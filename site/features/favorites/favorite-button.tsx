"use client";

export interface FavoriteButtonProps {
  readonly isFavorite: boolean;
  readonly onToggle: () => void;
  readonly label: string;
}

export function FavoriteButton({ isFavorite, onToggle, label }: FavoriteButtonProps) {
  return (
    <button
      type="button"
      className={`favorite-button${isFavorite ? " is-saved" : ""}`}
      aria-label={label}
      aria-pressed={isFavorite}
      title={label}
      onClick={(event) => {
        event.stopPropagation();
        onToggle();
      }}
    >
      <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <path d="M23.9986 5L17.8856 17.4776L4 19.4911L14.0589 29.3251L11.6544 43L23.9986 36.4192L36.3454 43L33.9586 29.3251L44 19.4911L30.1913 17.4776L23.9986 5Z" />
      </svg>
    </button>
  );
}
