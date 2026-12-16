import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "macro-photography",
  name: "Macro Photography",
  cn: "微距特写",
  cat: "布光与镜头",
  aliases: ["1:1 微距", "极致工艺特写", "Extreme Close-up"],
  prerequisites: ["bokeh"],
  quote: "把镜头贴到极近，放大拍机械表齿轮上的拉丝纹路和一颗透明水珠，让人一眼看见精密的做工质感。",
  tagline:
    "极近距离放大拍摄微小物体或局部表面肌理，把肉眼容易忽略的材质工艺和微观细节拍成主角的摄影手法。",
  desc: "苹果发布会展示芯片、腕表官网展示表冠滚花、面料或咖啡品牌展示颗粒肌理时，几乎一定会切进几张微距特写。由于极近距离下光学景深薄如蝉翼，合焦的那一毫米锐利到纤毫毕现，旁边几毫米外就已经柔化成细腻光晕——这种“微观放大 + 极薄清晰带”天然自带昂贵工艺感。",
  distinctions: [
    {
      targetId: "bokeh",
      label: "常规浅景深",
      text: "{c:bokeh} 常用来拍完整人物或物件并虚化远方背景；{c:macro-photography} 是极近距离 1:1 放大物体局部纹理，连同一件小物件上几毫米前后都会迅速脱焦虚化。",
    },
  ],
  learning: {
    assumes: "想用极具说服力的材质细节图展示工业设计、腕表、食品或面料的做工。",
    outcome: "能指定微距特写 + 具体微观表面肌理 + 极薄清晰焦点，避开平淡的常规远景。",
  },
  en: {
    quote:
      "Get right up close in 1:1 macro so we can see every machined metal groove and water droplet in razor detail.",
    tagline:
      "Extreme close-up photography that magnifies tiny subjects or craftsmanship textures with wafer-thin depth of field.",
    desc: "Nothing communicates physical build quality faster than a crisp macro detail shot—whether brushed metal grooves, watch gears, or woven fabric. Specify the exact millimeter where focus lands, and pair it with a full product shot so viewers know the context.",
    demo: '<img src="/images/terms/macro-photography.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Macro Photography",
        visualKind: "macro-photography",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Show the workmanship",
            text: "Close detail can reveal the weave or finish of a product.",
          },
          {
            title: "Pick a precise focus point",
            text: "Name the stitch or edge that must stay sharp.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Show the whole product first so viewers can place the detail.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["bokeh"],
      },
    ],
    lessonPractice: {
      title:
        "A full product shot of your headphones is too zoomed out on mobile to show off the machined metal grille and stitching. What works best?",
      options: [
        {
          id: "add-macro-detail",
          label:
            "Add a dedicated 1:1 macro close-up focusing sharply on the machined grille pores and edge chamfers",
          feedback: "Correct. True macro photography lets viewers feel craftsmanship at a glance.",
          correct: true,
        },
        {
          id: "write-longer-text",
          label: "Keep only the distant shot and write 500 words praising the build quality",
          feedback: "Showing tactile detail beats telling people it feels premium.",
          correct: false,
        },
        {
          id: "zoom-blurry-crop",
          label: "Digitally crop 500% into the existing wide photo",
          feedback: "Extreme digital cropping produces soft pixels instead of crisp macro optics.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Shoot an extreme 1:1 studio macro photograph focusing on a brushed steel watch gear and a single crystal water droplet, revealing microscopic machined grooves with wafer-thin depth of field melting softly just millimeters away.",
    },
    learning: {
      assumes:
        "Get right up close in 1:1 macro so we can see every machined metal groove and water droplet in razor detail.",
      outcome:
        "Extreme macro magnification reveals microscopic machined metal grooves with razor-thin focus.",
    },
    distinctions: [
      {
        targetId: "bokeh",
        label: "Shallow DoF & Bokeh",
        text: "Bokeh describes blur. Macro photography makes tiny details large enough to inspect.",
      },
    ],
  },
  references: [
    {
      title: "Macro Photography",
      title_en: "Macro Photography",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Macro_photography",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/macro-photography.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "微距特写",
      visualKind: "macro-photography",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "用微观细节替产品“自证贵重”",
          text: "与其写十句“精工细作”，不如给一张微距特写直接让人看见倒角高光、织物经纬或拉丝刀纹。",
        },
        {
          title: "给对焦点定死具体那 1 毫米",
          text: "微距景深极薄，写提示词时一定要说清焦点落在哪一处（比如“齿轮咬合处”或“水珠表面”），避免主体关键区发虚。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "产品首图仍需先交代完整外形让用户知道这是什么东西，微距特写适合作为第二屏或工艺细节模块来拉高质感。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["bokeh"],
    },
  ],
  lessonPractice: {
    title:
      "你想展示一款高端耳机的金属网罩和细腻缝线，但全貌图缩在手机屏上根本看不清材质。最有效的补图方式是？",
    options: [
      {
        id: "add-macro-detail",
        label: "补一张对准网罩孔洞和倒角高光的 1:1 微距图",
        feedback: "对。微距特写能让用户隔着屏幕“摸到”真实材质和精密工艺。",
        correct: true,
      },
      {
        id: "write-longer-text",
        label: "不配图，在全貌图下面写五百字夸材质有多好",
        feedback: "视觉工艺靠一眼看见说服人，长篇夸赞远不如一张真实微距。",
        correct: false,
      },
      {
        id: "zoom-blurry-crop",
        label: "把原来模糊的全貌图强行放大裁切 5 倍",
        feedback: "强行裁切只会得到满屏锯齿和马赛克，出不来真实微距锐度与薄景深。",
        correct: false,
      },
    ],
    en: {
      title:
        "A full product shot of your headphones is too zoomed out on mobile to show off the machined metal grille and stitching. What works best?",
      options: [
        {
          id: "add-macro-detail",
          label:
            "Add a dedicated 1:1 macro close-up focusing sharply on the machined grille pores and edge chamfers",
          feedback: "Correct. True macro photography lets viewers feel craftsmanship at a glance.",
          correct: true,
        },
        {
          id: "write-longer-text",
          label: "Keep only the distant shot and write 500 words praising the build quality",
          feedback: "Showing tactile detail beats telling people it feels premium.",
          correct: false,
        },
        {
          id: "zoom-blurry-crop",
          label: "Digitally crop 500% into the existing wide photo",
          feedback: "Extreme digital cropping produces soft pixels instead of crisp macro optics.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "拍摄一张 1:1 极致微距特写：镜头极近距离对焦在精密机械表拉丝钢齿轮与一颗晶莹水珠上，清晰呈现细微切削刀纹与金属光泽，前后几毫米外自然过渡到柔美浅景深虚化。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Shoot an extreme 1:1 studio macro photograph focusing on a brushed steel watch gear and a single crystal water droplet, revealing microscopic machined grooves with wafer-thin depth of field melting softly just millimeters away.",
    },
  },
});
