import type { ImageMetadata } from 'astro';

import demo from '../assets/shots/photocraft-demo.jpg';
import shotAdjustments from '../assets/shots/photocraft-adjustments.jpg';
import shotLayerStyles from '../assets/shots/photocraft-layer-styles.jpg';
import shotMasks from '../assets/shots/photocraft-masks.jpg';
import shotType from '../assets/shots/photocraft-type.jpg';
import shotVector from '../assets/shots/photocraft-vector.jpg';
import shotFilters from '../assets/shots/photocraft-filters.jpg';
import shotTransform from '../assets/shots/photocraft-transform.jpg';
import shotExport from '../assets/shots/photocraft-export-light.jpg';

const appIcons = import.meta.glob<ImageMetadata>('../assets/apps/*.png', {
  eager: true,
  import: 'default',
});

function appIcon(id: string): ImageMetadata {
  const icon = appIcons[`../assets/apps/${id}.png`];
  if (!icon) throw new Error(`Missing app icon: ${id}`);
  return icon;
}

export const site = {
  name: 'PhotoCraft',
  cn: 'PhotoCraft 中文站',
  tagline: '用纯 Rust 净室重写的开源图像编辑器',
  domain: 'photocraft.ndjp.net',
  github: 'https://github.com/storytold/photocraft',
  cnRepo: 'https://github.com/bbylw/photocraft-cn',
  releases: 'https://github.com/storytold/photocraft/releases',
  latest: 'https://github.com/storytold/photocraft/releases/latest',
  download: 'https://getartcraft.com/apps/photocraft',
  docs: 'https://github.com/storytold/photocraft/tree/main/book',
  discord: 'https://discord.gg/artcraft',
  artcraft: 'https://getartcraft.com/',
  apps: 'https://getartcraft.com/apps',
  issues: 'https://github.com/storytold/photocraft/issues',
  license: 'MIT OR Apache-2.0',
};

export const navItems = [
  { label: '试色', href: '#canvas', num: '01' },
  { label: '作品', href: '#plates', num: '02' },
  { label: '工具箱', href: '#toolbox', num: '03' },
  { label: 'PSD', href: '#psd', num: '04' },
  { label: 'Agent', href: '#agents', num: '05' },
  { label: '下载', href: '#download', num: '06' },
  { label: '应用家族', href: '#apps', num: '07' },
  { label: '问答', href: '#faq', num: '08' },
];

export const tickerItems = [
  '纯 Rust，100% 原生',
  '无 Electron',
  '72 个工具',
  '16 种调整图层',
  '27 + 6 种混合模式',
  '500+ 条命令',
  '真实 PSD 往返',
  '离线可用',
  'WASM 浏览器运行',
  'MIT / Apache-2.0',
];

export const figures = [
  { value: '72', label: 'Photoshop 工具箱工具' },
  { value: '16', label: '调整图层' },
  { value: '500+', label: '统一命令' },
  { value: '1,700+', label: '自动化测试' },
];

export interface Feature {
  id: string;
  no: string;
  tab: string;
  tabEn: string;
  art: string;
  title: string;
  short: string;
  body: string;
  specs: Array<[string, string]>;
  shot: ImageMetadata;
  alt: string;
}

export const features: Feature[] = [
  {
    id: 'adjustments',
    no: '01',
    tab: '调整图层',
    tabEn: 'ADJUST',
    art: '《日出·印象》 · Claude Monet, 1872',
    title: '改，而不悔。',
    short: '调整图层把每一次修改留在实时状态。16 种可叠加、可加蒙版、随时关掉的调整，原像素始终不动。',
    body: '色阶、曲线、自然饱和度、色相/饱和度……用蒙版限定范围，随手重排或关掉，也能直接作用到像素。曲线支持分通道，色阶自带实时直方图，还有黑白、通道混合器、渐变映射、照片滤镜、可选颜色，以及 .cube / .3dl / .look 颜色查找。',
    specs: [['16 种', '调整图层'], ['实时', '直方图'], ['分通道', '曲线编辑']],
    shot: shotAdjustments,
    alt: 'PhotoCraft 中打开着莫奈《日出·印象》，右侧显示色阶、自然饱和度调整图层与直方图面板。',
  },
  {
    id: 'styles',
    no: '02',
    tab: '图层样式',
    tabEn: 'STYLES',
    art: '《地出》 · William Anders / NASA, 1968',
    title: '让画面，长出光。',
    short: '投影、内阴影、外发光、内发光、斜面和浮雕、缎纹、描边与叠加——实时作用在任意图层上，包括文字。',
    body: '颜色、渐变与图案叠加从内置图案库取材，支持 Edit › Define Pattern 与 .pat 导入导出。样式可在图层间复制粘贴、一键隐藏全部效果；从 PSD 打开时也能匹配 Photoshop 的渲染。',
    specs: [['10 种', '图层效果'], ['实时', '文字图层样式'], ['.pat', '图案导入导出']],
    shot: shotLayerStyles,
    alt: 'PhotoCraft 的图层样式对话框正在编辑 EARTHRISE 文字图层的外发光与描边，背景是阿波罗 8 号拍摄的《地出》。',
  },
  {
    id: 'masks',
    no: '03',
    tab: '选区与蒙版',
    tabEn: 'MASK',
    art: '《戴珍珠耳环的少女》 · Johannes Vermeer, c. 1665',
    title: '选中它，不靠运气。',
    short: '从椭圆选框到主体选择。把任何选区变成图层蒙版、矢量路径或形状，智能选择在本地完成。',
    body: '选框、套索和魔棒负责精确，快速选择、对象选择与选择主体替你追踪轮廓，选择并遮住精修发丝边缘。羽化、扩展、收缩、平滑、增长、重新选择；不上云，不要账号。',
    specs: [['本地', '智能选择'], ['发丝级', '选择并遮住'], ['蒙版 / 路径 / 形状', '一键转换']],
    shot: shotMasks,
    alt: 'PhotoCraft 在《戴珍珠耳环的少女》面部画出椭圆选区，并用带椭圆蒙版的色相/饱和度图层把面部之外变成黑白。',
  },
  {
    id: 'type',
    no: '04',
    tab: '文字排版',
    tabEn: 'TYPE',
    art: '《内华达山脉》 · Albert Bierstadt, 1868',
    title: '字，值钱的样子。',
    short: '点文字与段落文字直接在画布上编辑，字符与段落控制一应俱全；文字保持可编辑，并往返 PSD。',
    body: '字体、字重、字号、行距、字距、对齐和颜色实时调整。完整的取色器支持屏幕取样与像素放大镜，文字图层还能直接套用图层样式。',
    specs: [['画布内', '直接编辑'], ['完整', '字符 / 段落'], ['PSD', '保持可编辑']],
    shot: shotType,
    alt: 'PhotoCraft 在《内华达山脉》画布上直接编辑 SIERRA NEVADA 标题文字，右侧打开字符与段落面板。',
  },
  {
    id: 'vector',
    no: '05',
    tab: '矢量形状',
    tabEn: 'VECTOR',
    art: '《睡莲》 · Claude Monet, 1906',
    title: '边缘，不靠像素撑。',
    short: '矩形、椭圆、三角形、多边形、星形、直线、钢笔、自由钢笔与曲率钢笔，统一为可无限缩放的形状图层。',
    body: '渐变填充，虚线和对齐描边；形状间可相加、相减、相交、排除。路径保存在路径面板里，可作矢量蒙版、描边或填充。PSD 语料里 116 个形状图层，像素与 Photoshop 全部一致。',
    specs: [['116 / 116', 'PSD 形状图层匹配'], ['无限', '分辨率'], ['布尔运算', '联合路径']],
    shot: shotVector,
    alt: 'PhotoCraft 在莫奈《睡莲》上叠加莲花的形状图层徽章，右侧显示路径锚点与形状图层。',
  },
  {
    id: 'filters',
    no: '06',
    tab: '滤镜',
    tabEn: 'FILTERS',
    art: '《星月夜》 · Vincent van Gogh, 1889',
    title: '先看见，再决定。',
    short: '每一种滤镜都在画布上实时预览，并通过选区限定范围。智能滤镜保持可编辑，随时改、藏、重排或加蒙版。',
    body: '高斯、动感、径向、镜头与模糊画廊；锐化、降噪；旋转扭曲、波浪、置换；像素化、油画、风、云彩、纤维、镜头光晕、光照效果……大半径模糊在 3.6MP 图上不到一秒。',
    specs: [['实时', '选区预览'], ['可编辑', '智能滤镜'], ['< 1 秒', '3.6MP 大半径高斯']],
    shot: shotFilters,
    alt: 'PhotoCraft 在《星月夜》的椭圆选区内实时预览 320 度的旋转扭曲滤镜。',
  },
  {
    id: 'transform',
    no: '07',
    tab: '变换与历史',
    tabEn: 'TRANSFORM',
    art: '《蒂顿山脉与蛇河》 · Ansel Adams, 1942',
    title: '换个角度，重新构图。',
    short: '自由变换支持缩放、旋转、斜切、扭曲与透视；图层、文字、形状、蒙版和选区一起动。',
    body: '还有精确的 90° / 180° 旋转与翻转、再次变换。完整历史记录、切换上一状态与历史记录画笔，让每一步都能撤回——甚至单独一笔笔触。',
    specs: [['5 种', '自由变换'], ['逐步', '历史记录'], ['可单步', '历史记录画笔']],
    shot: shotTransform,
    alt: 'PhotoCraft 对《蒂顿山脉与蛇河》的旋转副本显示自由变换控制柄，右侧历史记录面板列出打开的每一步。',
  },
  {
    id: 'export',
    no: '08',
    tab: '导出与主题',
    tabEn: 'EXPORT',
    art: '《吻》 · Gustav Klimt, 1907–1908',
    title: '导出，要快要准。',
    short: '导出为一屏搞定格式、质量、透明度与缩放，带预览和体积估算；快捷导出 PNG 只需一步。',
    body: '在深色 Pro、轻盈 Studio 与 Classic 主题之间切换。从照片到界面素材，从多页文档到网页图片，交付之前先看到结果。',
    specs: [['实时', '体积估算'], ['一步', '快捷导出 PNG'], ['3 套', '界面主题']],
    shot: shotExport,
    alt: 'PhotoCraft 的浅色主题导出为对话框，显示克里姆特《吻》的 JPG 预览、质量 90、缩放 50% 与约 684K 的体积估算。',
  },
];

export const demoShot: ImageMetadata = demo;

export interface ToolItem {
  en: string;
  cn: string;
  isNew?: boolean;
}

export const tools: ToolItem[] = [
  { en: 'Move', cn: '移动' },
  { en: 'Artboard', cn: '画板' },
  { en: 'Rectangular Marquee', cn: '矩形选框' },
  { en: 'Elliptical Marquee', cn: '椭圆选框' },
  { en: 'Single Row Marquee', cn: '单行选框' },
  { en: 'Single Column Marquee', cn: '单列选框' },
  { en: 'Selection Brush', cn: '选择画笔', isNew: true },
  { en: 'Lasso', cn: '套索' },
  { en: 'Polygonal Lasso', cn: '多边形套索' },
  { en: 'Magnetic Lasso', cn: '磁性套索' },
  { en: 'Object Selection', cn: '对象选择' },
  { en: 'Quick Selection', cn: '快速选择' },
  { en: 'Magic Wand', cn: '魔棒' },
  { en: 'Crop', cn: '裁剪' },
  { en: 'Perspective Crop', cn: '透视裁剪' },
  { en: 'Slice', cn: '切片' },
  { en: 'Slice Select', cn: '切片选择' },
  { en: 'Frame', cn: '画框' },
  { en: 'Eyedropper', cn: '吸管' },
  { en: 'Color Sampler', cn: '颜色取样器' },
  { en: 'Ruler', cn: '标尺' },
  { en: 'Note', cn: '注释' },
  { en: 'Count', cn: '计数' },
  { en: 'Remove', cn: '移除' },
  { en: 'Spot Healing Brush', cn: '污点修复画笔' },
  { en: 'Healing Brush', cn: '修复画笔' },
  { en: 'Patch', cn: '修补' },
  { en: 'Content-Aware Move', cn: '内容感知移动' },
  { en: 'Red Eye', cn: '红眼' },
  { en: 'Brush', cn: '画笔' },
  { en: 'Pencil', cn: '铅笔' },
  { en: 'Mixer Brush', cn: '混合器画笔' },
  { en: 'Color Replacement', cn: '颜色替换' },
  { en: 'Clone Stamp', cn: '仿制图章' },
  { en: 'Pattern Stamp', cn: '图案图章' },
  { en: 'History Brush', cn: '历史记录画笔' },
  { en: 'Art History Brush', cn: '艺术历史记录画笔' },
  { en: 'Eraser', cn: '橡皮擦' },
  { en: 'Background Eraser', cn: '背景橡皮擦' },
  { en: 'Magic Eraser', cn: '魔术橡皮擦' },
  { en: 'Gradient', cn: '渐变' },
  { en: 'Paint Bucket', cn: '油漆桶' },
  { en: 'Outline Fill', cn: '轮廓填充', isNew: true },
  { en: 'Blur', cn: '模糊' },
  { en: 'Sharpen', cn: '锐化' },
  { en: 'Smudge', cn: '涂抹' },
  { en: 'Adjustment Brush', cn: '调整画笔', isNew: true },
  { en: 'Dodge', cn: '减淡' },
  { en: 'Burn', cn: '加深' },
  { en: 'Sponge', cn: '海绵' },
  { en: 'Pen', cn: '钢笔' },
  { en: 'Freeform Pen', cn: '自由钢笔' },
  { en: 'Curvature Pen', cn: '曲率钢笔' },
  { en: 'Add Anchor Point', cn: '添加锚点' },
  { en: 'Delete Anchor Point', cn: '删除锚点' },
  { en: 'Convert Point', cn: '转换点' },
  { en: 'Horizontal Type', cn: '横排文字' },
  { en: 'Vertical Type', cn: '直排文字' },
  { en: 'Horizontal Type Mask', cn: '横排文字蒙版' },
  { en: 'Vertical Type Mask', cn: '直排文字蒙版' },
  { en: 'Path Selection', cn: '路径选择' },
  { en: 'Direct Selection', cn: '直接选择' },
  { en: 'Rectangle', cn: '矩形' },
  { en: 'Ellipse', cn: '椭圆' },
  { en: 'Triangle', cn: '三角形' },
  { en: 'Polygon', cn: '多边形' },
  { en: 'Star', cn: '星形', isNew: true },
  { en: 'Line', cn: '直线' },
  { en: 'Custom Shape', cn: '自定形状' },
  { en: 'Hand', cn: '抓手' },
  { en: 'Rotate View', cn: '旋转视图' },
  { en: 'Zoom', cn: '缩放' },
];

export interface Capability {
  key: string;
  kicker: string;
  title: string;
  body: string;
  tags: string[];
}

export const capabilities: Capability[] = [
  {
    key: 'A',
    kicker: 'BRUSH ENGINE',
    title: '一支真正懂笔的笔刷引擎',
    body: '形状动态、散布、纹理、双重画笔、颜色动态、传递、笔刷姿态、湿边、建立与平滑（含拉绳模式）；压感、倾斜、旋转与方向全部可用。支持笔刷预设、从选区定义画笔，以及可确定、可回放的每一笔。',
    tags: ['压感 / 倾斜', '湿边', '可回放笔触'],
  },
  {
    key: 'B',
    kicker: 'LAYERS, DONE PROPERLY',
    title: '图层，做到位',
    body: '组、剪贴蒙版、像素与矢量蒙版、纯色 / 渐变 / 图案填充图层、调整图层、带智能滤镜的实时智能对象、无损变换与变形；多图层对齐、分布、链接，Alpha 通道与快速蒙版，不透明度与填充，锁定、颜色标签和图层类型筛选。',
    tags: ['27 + 6 混合模式', '智能滤镜', '多图层对齐'],
  },
  {
    key: 'C',
    kicker: 'COLOUR & DEPTH',
    title: '任意颜色，任意位深',
    body: 'RGB、灰度、CMYK 与 Lab 文档，8 / 16 / 32 位每通道自由切换。位深与颜色模型是运行时数据，所以每个工具都能在每种位深下工作。纯 Rust 的 ICC 色彩管理支持嵌入配置文件、指定与转换配置文件、四种渲染意图、黑场补偿、软打样与 GPU 溢色警告。',
    tags: ['8 / 16 / 32-bit', 'ICC 色彩管理', 'GPU 软打样'],
  },
  {
    key: 'D',
    kicker: 'EVERYDAY ESSENTIALS',
    title: '每天都要用的，也在',
    body: '自动色调、对比度与颜色；色调均化；图像与画布大小；裁剪与裁边；显示全部；填充与描边；合并拷贝；原位粘贴；参考线、标尺、网格与吸附；动作录制与回放；以及一个按 ⌘F 就能唤出的命令面板。',
    tags: ['动作录制', '参考线与吸附', '命令面板 ⌘F'],
  },
];

export const formatGroups = [
  {
    label: '分层文档',
    en: 'LAYERED',
    items: ['PSD / PSB', '分层 TIFF', 'OpenRaster .ora', 'Krita .kra', 'Paint.NET .pdn 只读', 'GIMP XCF 只读', 'Affinity 只读', '.pcraft 原生'],
  },
  {
    label: '位图与 HDR',
    en: 'RASTER',
    items: ['PNG 8/16-bit', 'TIFF 8/16/32f', 'JPEG', 'WebP 有损 / 无损', 'GIF', 'BMP', 'TGA', 'ICO', 'QOI', 'PNM', 'OpenEXR half/float', 'Radiance HDR', 'FITS 8/16/32f', 'HEIC 只读', 'AVIF 仅写入'],
  },
  {
    label: '矢量与形状',
    en: 'VECTOR',
    items: ['SVG 打开为形状图层', 'SVG 置入为智能对象', '渐变填充', '矢量蒙版', '路径面板', '布尔运算'],
  },
  {
    label: '色彩与深度',
    en: 'COLOUR',
    items: ['RGB', '灰度', 'CMYK', 'Lab', '8 / 16 / 32 位', 'ICC 转换', '软打样 ⌘Y', '溢色警告 ⇧⌘Y'],
  },
];

export const formatNotes = [
  'PNG 保留 8 / 16 位采样，TIFF 保留 8 / 16 位与 32 位浮点，OpenEXR 保留 half / float；JPEG、WebP 等 8 位格式会降低高位深采样，并在导出时给出警告。',
  'iPhone 与 Mac 的 HEIC 照片为只读（官方构建内置；源码构建可选 --features heif）。AVIF 为可选 avif 构建特性下的只写输出，AVIF 解码与 JPEG XL 暂不可用。',
  'Affinity 文档（.af / .afdesign / .afphoto / .afpub）可原生打开但只读，保留画板、图层、矢量、文字、图像与蒙版；效果、调整等未支持部分会列在警告里，且不支持导出 Affinity 格式。',
];

export const psdStats = [
  { value: '307 / 309', label: 'psd-tools 测试集', note: '打开再保存，渲染结果一致' },
  { value: '169 / 170', label: '混合测试集', note: 'ag-psd / psd-tools 语料往返' },
  { value: '116 / 116', label: 'PSD 形状图层', note: '像素与 Photoshop 完全一致' },
  { value: '1,700+', label: '自动化测试', note: '往返、合成 oracle 与多位深校验' },
];

export const psdBullets = [
  {
    no: '01',
    title: '忠实往返',
    text: '尚未建模的原始块、描述符与附加数据，会原样带过而不是被丢弃。',
  },
  {
    no: '02',
    title: '像素级对齐',
    text: '合成 oracle 拿我们的渲染结果对照 Photoshop 的合并图像，覆盖渐变插值、图层效果、形状描边、剪贴与填充不透明度。',
  },
  {
    no: '03',
    title: '大文档原生打开',
    text: 'PSB、16 / 32 位文件，以及 CMYK 和 Lab 文档，无需转格式即可打开。',
  },
];

export interface ConsoleTab {
  id: string;
  label: string;
  sub: string;
  command: string;
  lines: Array<{ kind: 'cmd' | 'ok' | 'info' | 'out' | 'dim'; text: string }>;
}

export const consoleTabs: ConsoleTab[] = [
  {
    id: 'run',
    label: '无界面编辑',
    sub: 'RUN',
    command: `photocraft-cli run wave.psd \\
  --cmd filter.sharpen.smartSharpen \\
    --params '{"amount":80}' \\
  --cmd layer.newAdjustmentLayer.curves \\
    --params '{"points":[[0,0],[64,48],[192,212],[255,255]]}' \\
  --out wave-final.png`,
    lines: [
      { kind: 'ok', text: '打开 wave.psd · 3,840 × 2,560 · RGB 8-bit' },
      { kind: 'ok', text: 'filter.sharpen.smartSharpen  amount=80' },
      { kind: 'ok', text: 'layer.newAdjustmentLayer.curves  已创建' },
      { kind: 'out', text: 'wave-final.png 已输出 · 2 条命令 · 0.74s' },
    ],
  },
  {
    id: 'batch',
    label: '批量处理',
    sub: 'BATCH',
    command: `photocraft-cli batch --actions grade.json \\
  --in ./raw --out ./graded`,
    lines: [
      { kind: 'ok', text: 'raw/001.psd → graded/001.png    ✓ 0.81s' },
      { kind: 'ok', text: 'raw/002.psd → graded/002.png    ✓ 0.63s' },
      { kind: 'ok', text: 'raw/003.psd → graded/003.png    ✓ 0.92s' },
      { kind: 'ok', text: 'raw/004.psd → graded/004.png    ✓ 0.58s' },
      { kind: 'out', text: '完成：4 个文件 · 0 个失败 · 动作来自 grade.json' },
    ],
  },
  {
    id: 'mcp',
    label: '接入 Agent',
    sub: 'MCP',
    command: `photocraft-cli mcp --headless \\
  --automation-read-root ./work \\
  --automation-write-root ./work`,
    lines: [
      { kind: 'info', text: 'MCP server 已就绪 · stdio' },
      { kind: 'dim', text: '→ tools/list   512 commands' },
      { kind: 'ok', text: 'tools/call  layer.newAdjustmentLayer.curves   ok' },
      { kind: 'ok', text: 'tools/call  file.exportAs                      ok' },
      { kind: 'out', text: '读写范围限定于 ./work' },
    ],
  },
];

export const hoodItems = [
  {
    no: '01',
    title: '引擎优先',
    body: '纯数据文档模型与命令引擎打底，上面只盖一层薄薄的 egui 界面。构建期强制 24 个 crate 的依赖分层。',
    tag: '24 CRATES',
  },
  {
    no: '02',
    title: '两个合成器',
    body: 'CPU 合成器作为参考 oracle，wgpu 合成器负责把画布送上 GPU（Metal / Vulkan / DX12 / WebGPU）。两者互相校验。',
    tag: 'CPU × WGPU',
  },
  {
    no: '03',
    title: '写时复制瓦片',
    body: '256² 稀疏瓦片让撤销变得便宜、大画布保持轻量；效果图按图层状态缓存，改动一处不会重算全图。',
    tag: '256² TILES',
  },
  {
    no: '04',
    title: '浏览器也能跑',
    body: '完整引擎与界面都能编译到 WebAssembly，不依赖本地安装，放在任何静态服务器上就能用。',
    tag: 'WASM',
  },
  {
    no: '05',
    title: '净室实现',
    body: '只依据公开规范与可观察行为实现，不包含任何专有代码、着色器或素材。',
    tag: 'CLEAN-ROOM',
  },
  {
    no: '06',
    title: '拿真文件测试',
    body: '1,700+ 项测试覆盖 PSD 往返、合成 oracle、多位深校验，以及 Photoshop 生成的 oracle 语料和公开测试集。',
    tag: '1,700+ TESTS',
  },
];

export const platforms = [
  {
    id: 'windows',
    name: 'Windows',
    mark: 'windows',
    arch: 'x64 · arm64',
    formats: ['MSI 安装包', '便携 ZIP'],
    note: 'x64 与 Snapdragon / ARM PC 都有原生构建；安装包与可执行文件均已代码签名。',
  },
  {
    id: 'macos',
    name: 'macOS',
    mark: 'apple',
    arch: 'Apple 芯片 · Intel · Universal',
    formats: ['DMG 应用', 'CLI ZIP'],
    note: '应用与命令行工具均已签名并公证；独立 aarch64 / x86_64 CLI 从下一版开始提供，此前仅提供 universal 包。',
  },
  {
    id: 'linux',
    name: 'Linux',
    mark: 'linux',
    arch: 'x86_64 · aarch64 · riscv64',
    formats: ['AppImage', 'Flatpak', 'deb', 'rpm', 'tar.gz'],
    note: 'AppImage 免安装并支持自更新；Flatpak 需要 Flathub 的 freedesktop 运行时；riscv64 仅提供 tar.gz，需要 glibc 2.39+。',
  },
  {
    id: 'freebsd',
    name: 'FreeBSD',
    mark: 'freebsd',
    arch: 'x86_64',
    formats: ['tar.gz'],
    note: '预编译包要求 FreeBSD 15.1 或更高，按 /usr/local 布局解压后即可运行。',
  },
  {
    id: 'web',
    name: 'Web',
    mark: 'web',
    arch: 'WebAssembly',
    formats: ['静态站点 ZIP'],
    note: '在现代浏览器中运行，也可以托管到任意静态服务器，或按仓库文档用 Docker 自托管。',
  },
];

export interface CraftApp {
  id: string;
  name: string;
  use: string;
  href: string;
  icon: ImageMetadata;
  current?: boolean;
  community?: boolean;
}

export const craftingApps: CraftApp[] = [
  { id: 'photocraft', name: 'PhotoCraft', use: '图像编辑：图层、蒙版、文字与真正的 PSD 文件', href: site.download, icon: appIcon('photocraft'), current: true },
  { id: 'vectorcraft', name: 'VectorCraft', use: '矢量插画', href: 'https://getartcraft.com/apps/vectorcraft', icon: appIcon('vectorcraft') },
  { id: 'filmcraft', name: 'FilmCraft', use: '视频编辑、调色与声音', href: 'https://getartcraft.com/apps/filmcraft', icon: appIcon('filmcraft') },
  { id: 'lightcraft', name: 'LightCraft', use: '照片图库与 Raw 显影', href: 'https://getartcraft.com/apps/lightcraft', icon: appIcon('lightcraft') },
  { id: 'pdfcraft', name: 'PdfCraft', use: '阅读、整理与保护 PDF', href: 'https://getartcraft.com/apps/pdfcraft', icon: appIcon('pdfcraft') },
  { id: 'effectcraft', name: 'EffectCraft', use: '动态图形与视觉特效', href: 'https://getartcraft.com/apps/effectcraft', icon: appIcon('effectcraft') },
  { id: 'designcraft', name: 'DesignCraft', use: '页面排版与出版', href: 'https://getartcraft.com/apps/designcraft', icon: appIcon('designcraft') },
  { id: 'figcraft', name: 'FigCraft', use: '界面设计与原型', href: 'https://getartcraft.com/apps/figcraft', icon: appIcon('figcraft') },
  { id: 'wordcraft', name: 'WordCraft', use: '文字处理与文档', href: 'https://getartcraft.com/apps/wordcraft', icon: appIcon('wordcraft') },
  { id: 'soundcraft', name: 'SoundCraft', use: '音频录制与编辑', href: 'https://getartcraft.com/apps/soundcraft', icon: appIcon('soundcraft') },
  { id: 'deckcraft', name: 'DeckCraft', use: '演示文稿与幻灯片', href: 'https://getartcraft.com/apps/deckcraft', icon: appIcon('deckcraft') },
  { id: 'cadcraft', name: 'CADCraft', use: '计算机辅助设计', href: 'https://getartcraft.com/apps/cadcraft', icon: appIcon('cadcraft') },
  { id: 'gridcraft', name: 'GridCraft', use: '电子表格与数据', href: 'https://getartcraft.com/apps/gridcraft', icon: appIcon('gridcraft') },
  { id: 'texturecraft', name: 'TextureCraft', use: '3D 纹理绘制', href: 'https://getartcraft.com/apps/texturecraft', icon: appIcon('texturecraft') },
  { id: 'craft-anything', name: 'Craft Anything', use: '看懂任何软件，然后构建属于自己的', href: 'https://getartcraft.com/apps/craft-anything', icon: appIcon('craft-anything') },
  { id: 'solidcraft', name: 'SolidCraft', use: '参数化 3D CAD', href: 'https://github.com/tangency-labs/solidcraft', icon: appIcon('solidcraft'), community: true },
  { id: 'anicraft', name: 'AniCraft', use: '2D 矢量动画', href: 'https://getartcraft.com/apps/anicraft', icon: appIcon('anicraft') },
  { id: 'artcraft', name: 'ArtCraft', use: 'AI 辅助图像与视频创作', href: site.artcraft, icon: appIcon('artcraft') },
  { id: 'craft-launcher', name: 'ArtCraft Launcher', use: '发现并安装 Craft 应用', href: 'https://github.com/storytold/craft-launcher/releases', icon: appIcon('craft-launcher') },
  { id: 'fontcraft', name: 'FontCraft', use: '浏览、对比与管理字体', href: 'https://github.com/storytold/fontcraft', icon: appIcon('fontcraft') },
  { id: 'loopcraft', name: 'LoopCraft', use: '节拍、模式与歌曲', href: 'https://github.com/storytold/loopcraft', icon: appIcon('loopcraft') },
  { id: 'materialcraft', name: 'MaterialCraft', use: '程序化材质', href: 'https://getartcraft.com/apps/materialcraft', icon: appIcon('materialcraft') },
  { id: 'stencilcraft', name: 'StencilCraft', use: '模板设计与切割准备', href: 'https://github.com/storytold/stencilcraft', icon: appIcon('stencilcraft') },
];

export const faqs = [
  {
    q: '现在能替代 Photoshop 做日常工作吗？',
    paragraphs: [
      '还不能，PhotoCraft 目前处于早期 Alpha。它已经覆盖了 Photoshop 的很大一部分功能面，但还不是能替代日常专业工作的成品：最大的缺口在 AI / 生成式功能、排版与专业工作流的深度，以及插件兼容性。',
      '作为对照基准的 68 个 Photoshop 工具箱工具现在都已具备，其中艺术历史记录画笔仍不完整；每个 Photoshop 菜单项也已经接上命令，但这衡量的是接线，而不是行为完整度。分维度评估在仓库的路线图与一致性文档里。遇到问题欢迎带着系统、文档大小、图层数与截图提交 Issue。',
    ],
  },
  {
    q: 'PSD 真的能打开、修改、再保存吗？',
    paragraphs: [
      '可以。打开并重新保存后，psd-tools 测试集中 309 个文件有 307 个、混合 ag-psd / psd-tools 集中 170 个文件有 169 个，渲染结果保持一致。暂时没有建模的原始块、描述符和附加数据会被保留下来，而不是直接丢掉。',
      '需要说清楚的是：重新保存的文件与原文件并非逐字节相同，PhotoCraft 会重写图像资源、图层记录与合成图。只有独立的 craft-psd crate 在脱离文档模型解析与写回时，能对每个可解析的语料文件逐字节复现。',
    ],
  },
  {
    q: '支持哪些文件格式？',
    paragraphs: [
      '可以打开与保存 PSD、PSB、分层 TIFF、OpenRaster（.ora）、Krita（.kra）和原生 .pcraft；能读取 Paint.NET（.pdn）、GIMP XCF，以及只读的 Affinity 文档。SVG 可以作为形状图层打开，也可以作为矢量智能对象置入。',
      '位图方面覆盖 PNG（8/16 位）、TIFF（8/16/32 位浮点）、JPEG、WebP、GIF、BMP、TGA、ICO、QOI、PNM、OpenEXR、Radiance HDR、FITS，以及只读的 HEIC；AVIF 只能在可选构建下写入。更高位深遇到 8 位格式时会降采样并警告。',
    ],
  },
  {
    q: '为什么不用 Electron？',
    paragraphs: [
      '因为图像编辑器对延迟很敏感，而 PhotoCraft 想要原生性能。它用纯 Rust 写成：wgpu 合成器调用 Metal、Vulkan、DX12 或 WebGPU，写时复制瓦片让撤销和大画布变轻，多线程滤镜直接吃满 CPU 核心。没有 Electron，也没有内嵌浏览器。',
      '同时它还可以把完整引擎与界面编译成 WebAssembly，在浏览器里运行同一套代码。',
    ],
  },
  {
    q: 'AI Agent 能驱动 PhotoCraft 做什么？',
    paragraphs: [
      '所有菜单项、工具与对话框都注册在同一个命令表里，总数超过 500 条。UI、CLI、JSON 控制通道和 MCP 服务器调用的是同一批命令，所以你能点的，脚本或 Agent 也能做：无界面打开、编辑、保存，批量处理文件夹，或通过 MCP 接入工作流。',
      'MCP 模式可以用 --automation-read-root 和 --automation-write-root 把读写范围锁在指定目录里。桌面应用另外提供只监听本机回环地址、需要认证的控制通道，可检查界面状态、用指针事件操作工具，并离屏截图。',
    ],
  },
  {
    q: 'PhotoCraft 免费吗？代码是什么许可证？',
    paragraphs: [
      '免费，而且完全开源。代码采用 MIT 或 Apache-2.0 双许可证，由你任选其一，版权归 ArtCraft 团队与 PhotoCraft 贡献者所有。应用离线运行，不需要账号，也不依赖云端。',
      '随应用分发的字体、图标与图片各自保留原有开源许可证，作者、来源和许可证逐项列在仓库的 ATTRIBUTION.md 中。站点展示的艺术作品均属于公有领域。',
    ],
  },
  {
    q: 'Linux 上为什么拖不进文件？',
    paragraphs: [
      '在 Wayland 会话里，PhotoCraft 使用的窗口库 winit 0.30 暂不支持拖放，所以拖到窗口上的文件不会打开。可以改用 文件 › 打开，或者在文件管理器里复制图片，再回到 PhotoCraft 按 Ctrl+V 粘贴。',
      '想用拖放，可以切到 XWayland 启动，例如运行 WAYLAND_DISPLAY= photocraft 或 WAYLAND_DISPLAY= ./photocraft-linux-x86_64.AppImage；Flatpak 版本运行一次 flatpak run --nosocket=wayland --socket=x11 ai.storyteller.photocraft 即可。也可以在 偏好设置 › 性能 › Linux 显示服务器 里选择 X11。注意：非整数缩放（125% / 150% / 175%）下，XWayland 窗口会略微发虚，原生 Wayland 更清晰。',
    ],
  },
];

export const credits = {
  artworks: '作品图像均来自公有领域（Wikimedia Commons、NASA、美国国家档案馆），来源列于仓库 docs/images/SOURCES.md。',
  trademark: 'Adobe 与 Photoshop 是 Adobe Inc. 的商标或注册商标。PhotoCraft 是独立开源项目，与 Adobe 无关联、未获其赞助或背书；相关名称仅用于说明兼容的工作流。',
  translation: '本站为社区维护的中文站点，内容跟随 PhotoCraft 项目更新。',
};
