import { createElement, type ComponentType } from "react";

export type DefaultComponentModule<Props extends object> = {
  readonly default: ComponentType<Props>;
};

export interface PreloadedComponentResource<
  Props extends object,
  Module extends DefaultComponentModule<Props> = DefaultComponentModule<Props>,
> {
  readonly Component: ComponentType<Props>;
  readonly preload: () => Promise<ComponentType<Props>>;
  readonly preloadModule: () => Promise<Module>;
  readonly isReady: () => boolean;
  readonly getModule: () => Module | null;
}

/**
 * React.lazy keeps its own unresolved state even when the same import was
 * prefetched elsewhere. Keep the resolved component and module beside the
 * preload promise so a prepared client navigation renders synchronously
 * without briefly committing an empty Suspense fallback.
 */
export function createPreloadedComponent<
  Props extends object,
  Module extends DefaultComponentModule<Props> = DefaultComponentModule<Props>,
>(loader: () => Promise<Module>): PreloadedComponentResource<Props, Module> {
  let resolvedModule: Module | null = null;
  let resolvedComponent: ComponentType<Props> | null = null;
  let pendingModule: Promise<Module> | null = null;

  const preloadModule = (): Promise<Module> => {
    if (resolvedModule) return Promise.resolve(resolvedModule);
    if (!pendingModule) {
      pendingModule = loader()
        .then((module) => {
          resolvedModule = module;
          resolvedComponent = module.default;
          return module;
        })
        .catch((error: unknown) => {
          pendingModule = null;
          throw error;
        });
    }
    return pendingModule;
  };

  const preload = (): Promise<ComponentType<Props>> => {
    if (resolvedComponent) return Promise.resolve(resolvedComponent);
    return preloadModule().then((module) => module.default);
  };

  function PreloadedComponent(props: Props) {
    if (!resolvedComponent) throw preload();
    return createElement(resolvedComponent, props);
  }

  return {
    Component: PreloadedComponent,
    preload,
    preloadModule,
    isReady: () => resolvedComponent !== null,
    getModule: () => resolvedModule,
  };
}
