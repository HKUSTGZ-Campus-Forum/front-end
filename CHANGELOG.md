# Changelog

本项目的所有重要变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，
版本号遵循 [Semantic Versioning](https://semver.org/lang/zh-CN/)。
本文件为本仓库唯一正式的变更日志（早期 0.1.x 记录已并入本文件）。

---

## [Unreleased]

- 排课助手提示条的关闭图标在桌面和手机上均居中显示。

- 排课助手的普通排课与偏好排课均按讲课班匹配可选实验班，避免春季 UFUG2602 跨班组合。 Both solvers respect lecture-specific lab alternatives.

- 学业进度手动选课支持 2026-27 Fall，并自动补充排课系统发布的新学期，保留历史学期和草稿选择。

- 学业进度在加载超过 15 秒或请求失败时提供重试入口。首次加载失败时不再显示空白记录表单，刷新失败时保留已加载的内容。

- Retired direct public community URLs (including localized post, gugu, feedback and activity links) with server and client redirects; replaced footer community navigation with announcements and removed community rules.

- Replaced the homepage post feed with bilingual administrator-published announcements and four labelled historical notices; removed homepage gugu and the main sidebar community entry while retaining forum data.
- Removed Course Explore and review entry points, redirecting old URLs to the graph or course overview without deleting review data.

- 课程图谱在官方目录尚不可用或后端尚不支持官方范围时显示明确提示与重试入口，避免空白画布或误展示历史关系。

- 课程图谱保留经典界面，改用与课程页一致的最新官方规则；补全省略课程编号对应的关系，并正确显示条件引用、共修含义、同步日期与后修说明。此次为只读代码修复，无数据库迁移。

- 课程图谱：恢复截图对应的学科标签、关系图例与完整 SVG 画布，使用原排课图谱接口和节点布局；保留课程详情、选课操作及中英文/深浅主题，并补齐手机触控与加载失败重试。仅前端恢复，不修改课程数据库。

- Top navigation: the brand logo hover no longer draws a 1px border and background fill. It now shows a soft glow that follows the mark's shape, with no scale or movement, and it preserves the keyboard focus ring. The glow fades a dedicated layer's opacity instead of transitioning `filter`, which had swept a dark near-black tint before the blue because a `color-mix()` result interpolates unpremultiplied.

- MakerSpace: provide bilingual per-grant integration guides with full endpoints, scoped examples, pagination/error recovery and safe copy-for-AI/manual-copy controls.

- MakerSpace: open published works directly from the catalog; reserve preview labels for author/reviewer sessions, with loading, retry and session-expiry recovery.


- MakerSpace sync requests now load published resources and offer field selection, with automatic scope/type binding, protocol guidance and stale-version recovery in Chinese and English.


- Added bilingual account settings for profile visibility of saved works, published works and recent posts; favorites stay private by default, owners retain access, and the legacy connected-apps panel is removed.

### MakerSpace

- Added bilingual directional data-exchange requests, independent admin approval, one-time backend credentials, revocation and metadata-only audit. Hosted frames receive display preferences and a fixed login bridge without host tokens. Production activation remains gated by the reviewed migration and closed runtime.

- Removed the duplicate overview card from the TeamUp workspace page so its title leads directly to the team browser; catalog/profile reactions remain available.

- Owner-uploaded covers, linked creator names, persistent likes/favorites and profile work collections; MakerSpace now uses the same 22px white sidebar icon treatment as adjacent links.

- Unified public and copied URLs under `/makerspace/<slug>`, including TeamUp and its nested pages. Creation shows the fixed school prefix; legacy TeamUp URLs redirect while preserving queries.

- Added the bilingual creator workshop with private repository connections, bounded isolated previews, independent exact-version review and a published catalog. The sidebar opens MakerSpace and retains TeamUp through its existing integration. Platform attribution, secrets, session revocation and deployment gates are documented in `docs/features/makerspace.md`; this entry does not imply production activation.


### Added

- **通知打开即已读**：通知页加载成功后自动将已有通知全部设为已读并同步铃铛角标，移除手动已读按钮和未读筛选；同步失败保留列表并提供中英文重试提示。

- **iPhone 设备通知**：顶栏新增通知入口，通知中心提供中英文主屏幕安装指引、主动授权、订阅状态校验、此设备测试及关闭功能；修正 Base64URL 密钥编码，退出账号时清理设备推送，后台通知使用安全站内跳转并保留其他窗口草稿。

- **原创站娘柚柚**：共享 dev 默认改用经确认的原创分层 2.5D 模型，支持眼睛/头部跟随、眨眼、口型、发梢与身体动作、六种表情及助手思考/回复/错误联动；保留模型设置和会话历史圆形入口，并在折叠或隐藏页面时停止动画。

- **排课日历导出**：固定课程、候选优选及已保存方案预览支持下载 `.ics`，按真实教学日期展开所有所选班别；缺日期时显式补充、无时间班别提示，导出前预览课次数量与日期范围，并补齐中英文、时区和重复日期/文本转义校验。
- **首页招新入口**：首页轮播首位新增 NODE 提示词夺旗挑战海报，点击进入本地化招新页面；右下角“安装应用”按钮上方同步增加同尺寸、无 Emoji 的“招新挑战”入口。
- **NODE 招新开发者后台恢复**：在保留当前招新页面全部内容的前提下，恢复指定校园账号可见的“开发者后台”入口与独立后台页面，用于查看全部 Prompt、单次得分、Agent 反馈、活动概况和每账号最佳单次成绩排行榜；入口显示和数据读取继续由服务端白名单双重保护。
- **招新挑战新手引导**：在 `/recruitment` 任务说明与 Prompt 输入区之间新增“指挥机器人闯密室”三步引导，用日常语言解释参与者输入、Agent 行动和系统评分，并补齐中英文、移动端与深色主题适配。
- **组队入口升级**：桌面与移动端主导航保留原“组队 / Form a team”名称和图标，但统一进入独立接入应用 `/teamup/`；不再并列展示“课程组队”入口，旧 `/matching`（含英文和子路径）以保留查询参数与锚点的永久重定向兼容历史链接。入口继续由 `NUXT_PUBLIC_TEAMUP_ENABLED` 控制，只有独立路由健康后才启用。
- **NODE 招新实时排位 Agent 挑战**：新增不出现在主界面导航中的独立双语 `/recruitment` 页面；参与者使用学校账号登录后，可不限总次数地提交不超过 100 个字符的策略，查看每轮行动轨迹与得分，并按个人历史最高分参加实时排行榜；同分时首次达到该分数更早者优先。Agent 不具备 SSH、Shell、生产数据库、主机文件或任意外网权限。
- **MeetCampus 权威世界模拟**：新增连续计时行程、场景活动、双向邀请、确定性结果、来源可追溯记忆与可审计决策；20 个居民使用同一套运行时，并为唯一内测账号提供视角切换、地图实时移动、沉浸式归来汇报及中英文桌面/手机调试界面。
- **双语首页轮播管理**：管理员后台新增“首页轮播”工作台，支持上传横幅、配置本站或 HTTPS 跳转、按中文/英文/双语定向、停用、归档恢复和调整顺序；首页改为读取公开轮播配置，接口异常时使用语言正确的内置横幅回退，并补齐审计、稳定图片地址、移动端和深色主题适配。
- **全局论坛 AI 助手预览**：共享开发环境新增登录用户可用的全局对话框，支持新建对话、读取和删除个人历史记录；模型请求由后端代理到 OpenAI 兼容接口，供应商密钥不进入浏览器，回复会联动 Hiyori 的说话与口型接口。
- **Live2D 桌宠快捷菜单**：鼠标悬停或键盘聚焦桌宠时显示两个圆形操作入口，可配置个人 Live2D 模型地址或直接打开助手历史对话；自定义模型保存在浏览器本地并支持恢复默认模型。
- **全局 Live2D 桌宠预览**：共享开发环境在所有页面左下角加载基于 `l2d` 的演示桌宠，支持动作、表情、点击反馈、参数驱动口型、折叠与加载失败重试；移动端与减少动态效果偏好默认收起，正式环境默认关闭并允许通过运行时配置替换自有模型。
- **排课候选课程优选模式**：在原有“固定课程排课”之外新增独立的候选池与课程数量范围，可按基础分、学分、课程数量、早课、空闲/占用时段、指定课程及指定班别精确计分；完整穷举后按前 X 个不同分数保留全部并列方案，支持进度、取消、结果缓存、方案记忆与保存分享，并复用现有课表、中英文、明暗主题及移动端 UI。
- **排课方案保存与分享**：用户可把当前具体班别组合保存为命名方案，更新或另存多个方案，并在“我的方案”中读取、预览、应用、删除和调整分享范围；新增仅链接与公开分享、共享方案筛选/详情、独立私密副本、课程安排更新/不可用提示，以及完整中英文、深色主题和手机端适配。
- **首次 SSO 登录资料确认**：由学校 SSO 新建的账号首次进入时必须确认 2–50 字符公开用户名，可选上传头像；新增中英文、桌面/手机与深色主题适配，并通过持久化路由守卫防止刷新或直接访问其他页面绕过。
- **HKUST(GZ) 学校 SSO 登录入口**：登录页新增双语 OIDC 登录、配置中/跳转中/失败状态和移动端适配；回调使用一次性登录票据承接，不在 URL 中暴露 UniKorn JWT。
- **发帖标签推荐与搜索**：发帖页新增常用 `club` 快捷标签和动态标签建议，支持鼠标与键盘选择；标签搜索失败时仍可自由输入，活动入口会自动锁定规范化的 `club` 标签，确保活动帖进入社团活动列表。

### Changed

- **前端自动更新**：取消反复出现的“发现新前端版本”确认弹窗，改为后台检查真实部署版本并自动生效；稳定 Service Worker 注册地址、构建时写入缓存版本，并增加跨刷新防循环、离线重试和编辑/上传/排课工作区保护。旧客户端首次迁移仍可能发生一次自动刷新，后续使用新保护机制。

- Reconstructed developer/agent documentation around task indexes, source/page maps, current feature contracts and same-change documentation updates; unified Claude instructions through `AGENTS.md` and preserved prior docs under `docs/archive-20260905`.

- **招新挑战页面与赛制重构**：Prompt 输入区前移到主要任务区之后，新增每 10 秒更新、显示全部参赛用户名与最佳分数的排行榜及个人排名提示；移除行动面板中的卡通人物，改为双栏行动轨迹与结果布局，并重写原“一人一次”相关的中英文说明。
- **排课热度 badge 改造与迷你历史趋势**：课程卡片热度 badge 由文字"购物车 人数"改为 `lucide:flame` 火焰图标 + 人数（少样本统一显示 `<5`）。悬浮 badge 时，在解释浮层内按需拉取该课程近 7 天历史（受 `canShowPopularityHistory` 权限门控），内嵌"关注中/正在排课"两条线的迷你趋势图（复用历史图表组件，启用迷你模式：限高、隐藏坐标轴标题与数据点 tooltip、以自定义图例代替），数据不足时显示"暂无趋势数据"；浮层内提供"查看完整趋势"入口，可打开全屏历史表。修复悬浮窗被拉得过高/图表被撑大裁半、鼠标移到浮层即消失点不到按钮、图标与数字不对齐等问题。
- **排课热度统计隐私收敛**：课程卡片仅展示按已验证校内邮箱去重的购物车人数，不再统计私密、仅链接或公开的已保存方案；少于 5 人的小样本统一显示“少量”，原生浏览器提示改为支持键盘、手机和深色主题的站内信息浮层。
- **仅保留学校 SSO 认证**：关闭 UniKorn 帐密登录、自助注册、密码找回、密码重置与密码修改入口；旧认证页面统一跳转登录页，登录页仅展示 HKUST(GZ) 学校账号登录。
- **站内退出统一回首页**：退出时撤销并清除 UniKorn 本地会话，中文和英文页面分别返回对应语言首页，不再跳转到学校 SSO 登出完成页；学校 SSO 会话保持有效，后续登录可继续使用学校的自动认证。
- **AMWC 结果站接入**：首页大赛横幅与桌面/移动侧栏的百块奖金入口统一指向 AMWC 最终结果站，并以安全的新标签外链打开；原 `/contest` 参赛和管理页面继续保留。
- **筛选编辑模式增加"清除所有屏蔽时段"**：排课工作台侧边栏"筛选"按钮的悬浮提示卡片内新增"清除所有屏蔽时段"按钮（带擦除图标），点击即一次性还原课表编辑模式中屏蔽的所有时段；悬浮卡片由纯提示改为可交互，并补上一段透明悬浮桥使按钮可被点击命中。样式同步调整：编辑模式开启时悬浮卡片改用强调色边框并加光环更显眼；为"清除所有"悬停、底部"购物车"主按钮及空购物车"添加课程"按钮引入主题令牌 `--text-on-interactive`（浅/深主题均白色，避免沿用随主题变化的 `--text-inverse` 导致深色模式下文字对比不足）。
- **悬浮班别预览占用时段**：排课工作台侧边栏中，将鼠标悬停到某个班别（课程组合胶囊）上时，左侧课表会用醒目的品牌蓝实色虚线框（半透明填充）圈出该班别占用的全部时间段，便于在切换班别前预览时间占用；预览即时显现、移开即消失（不带动效）。可在侧边栏"菜单"面板中开关（默认开启，选择本地持久化）。

### Fixed

- **招新 Prompt 自动通关漏洞**：页面明确提示 Agent 只执行参与者写出的行动步骤，并为过于含糊或超出 Prompt 授权范围的行动补充可读反馈，避免无关短句被误解为完整解题策略。
- **附件上传状态与草稿清理**：发帖页不再把图片解码/压缩阶段误报为“上传中 1%”，改为分别显示处理图片、准备上传、传输进度和服务端确认；图片处理超过 15 秒会安全回退原文件，移除附件可立即取消处理，服务端暂时无法删除 OSS 对象时也会进入后台重试而不阻塞草稿操作。
- **管理员侧栏图标区分**：管理员入口改用盾牌用户图标，不再与普通用户入口共用相同头像图标，桌面展开态与手机抽屉态保持现有尺寸、对齐和选中反馈。
- **候选课程优选偏好意外重置**：评分数字框处于清空、仅负号等编辑中间态时，不再用无效草稿覆盖浏览器中最后一份有效评分配置；模式、候选池、课程范围、Top X 与方案位置仍会正常记忆。
- **候选课程优选结果误报过期**：计算期间若课程数据或评分条件发生异步变化，会丢弃旧快照并自动按最新条件重算；课程列表顺序、内部索引及教室/教师等不影响求解的展示字段不再误触发“条件已改变”，重新计算时旧提示也不会覆盖进度；部分候选暂时没有完整可用班别时，最多课程数会按剩余候选自动收窄，而不是误判整个范围无效。
- **桌宠收起后无法恢复**：收起与展开共用同一个持久切换按钮，收起后保留向上箭头入口，并同步清除残留对话气泡。
- **发帖按钮与附件进度反馈**：修复标题或正文曾短暂无效后校验错误滞留、导致合法内容仍无法发布的问题；发布按钮在上传期间显示附件总进度，附件上传按准备、传输、服务端确认分阶段反馈并在确认阶段停留于 99%；没有认证身份时明确显示仍可使用普通身份发帖。
- **帖子/反馈等 Markdown 正文深色模式背景错误**：`md-editor-v3` 预览根容器按库内置的光/暗 `--md-bk-color` 上色（浅色为白、深色为纯黑），与站内卡片底色不一致；现把 Markdown 预览根背景固定为主题表面色，并把代码块/行内代码/引用/表格的背景重映射到主题次级表面色带，深浅主题下均与页面协调。
- **购物车 MOES 快捷筛选缺失**：排课助手购物车的常用学科标签补充 `MOES`，无需先手动搜索即可一键筛选 MOES 课程。
- **富文本与全局搜索存储型 XSS**：反馈正文、反馈合并请求和比赛说明统一使用带白名单过滤的 Markdown 预览；搜索下拉改为 Vue 文本节点分段高亮，不再把帖子标题、用户名、标签或课程字段作为 HTML 注入页面。
- **课表块信息精简**：移除排课工作台左侧课表块内重复的购物车人数徽标，课程热度继续保留在右侧课程卡片中，避免挤占课程名称与班别信息的显示空间。
- **排课方案恢复与头像上传**：排课冲突判断现同时考虑课程会议的实际生效日期，并把同一 section 因换教室拆分的日期段视为一个原子班别，避免“课程信息最新”却无法恢复方案；头像上传改为显示可操作的中英文错误提示，并配合后端仅在 OSS 对象真实存在时确认上传成功。
- **浏览器标签品牌信息**：排课助手学期选择页与工作区补上中英文页面标题，浏览器标签不再回退为全站默认名称；全站 favicon 恢复为白底蓝色标志并改用新资源路径，避免学校正式域名继续命中旧的深色图标缓存。
- **带字母后缀的实验班显示**：排课侧栏保留 `LA2A`、`LA2B` 等官方 section 全名，不再把不同实验班都缩写成相同的 `LA2`。
- **排课方案页面缺少返回入口**：“我的方案”和“共享方案”新增明确的“返回排课助手”导航；从具体学期工作区进入时会返回原学期，从学期选择页进入时返回排课助手首页，并在方案列表、共享详情和复制流程之间保留该来源上下文。
- **MCGA 课程纳入口径**：按实际满足基础课、专业必修与专业选修要求的课程计算，多专业取去重并集，并排除通识课、Option、选修池冗余课程及未通过课程。
- **学业进度 GPA 计算权重**：OCGA 与 MCGA 改为按课程学分加权计算，并统一 A+ 的 4.3 绩点映射；中英文说明同步更新，不再把不同学分课程等权处理。
- **学校域名头像加载与登录页精简**：用户头像改由 UniKorn 同源端点根据数据库文件关联读取，不再向浏览器暴露 OSS 签名地址；头像缺失或加载失败时立即显示用户名首字母，同时移除 SSO 登录页底部的帐密停用提示区块。
- **课表卡片 section 与课程代码被挤压成两行**：排课工作台课表块此前仅凭"日列宽是否 >150px"的硬编码阈值决定是否把 section 内嵌到课程代码同一行，实际内容放不下时会把代码与 section 挤成两行。现按每个块在真实 DOM 中渲染的文本宽度与卡片内容宽度比较，避开 Safari Canvas 字体回退造成的误判；放得下才内嵌，放不下则降级为标题下方的独立图标行，同时保护课程代码不被压缩换行；判定抽成可单测的纯函数 `canInlineSectionWidths`
- **筛选悬浮卡片"[已关闭]"颜色修正**：排课工作台侧边栏"筛选"按钮悬浮提示中，编辑模式关闭时显示的 `[已关闭]` 状态文字此前沿用强调蓝，现改为灰色（开启时为蓝色的 `[已开启]`），状态区分更清晰
- **课程评价跨学期汇总**：课程评价入口改为课程级页面，默认展示所有历史学期的评价并在每条评价上标注所属学期；写评价仍绑定当前开课学期，旧的按学期评价 URL 自动跳转到新入口，长列表支持分页加载
- **全局搜索帖子预览过长**：顶栏搜索下拉中的帖子结果最多展示 2 条，避免帖子卡片把用户与课程结果推到首屏之外；完整帖子结果继续在搜索页分页查看
- **发布页深色模式背景残留**：`/forum/postMessage` 页面卡片的硬编码浅色背景/边框/标题/返回链接颜色改为主题 token（`--surface-primary` / `--border-primary` / `--card-shadow` / `--text-primary` / `--interactive-primary`），darkmode 下不再显示白底
- **帖子详情页右上角按钮渲染错误**：分享/复制/删除小图标按钮被全局 `button { min-height: 44px }` 规则撑高变形，重置 `min-height: 0`；`ForumUiIcon` 手写 SVG 统一替换为 lucide 图标（`lucide:eye` / `lucide:share` / `lucide:check` / `lucide:trash-2`），与全站图标方案一致
- **顶栏主题切换按钮状态不同步**：SSR 服务端无法读取 localStorage，客户端 persistedstate 插件在 hydration 前把 store 恢复为 `deep-dark`，与 SSR 渲染的 light 初始状态不一致 → Vue 生产环境 hydration class mismatch（只检查不修复），页面背景（FOUC 脚本）已是 dark 但按钮停在 SSR 的 light 态、点击无变化。修复：`themeStore` 初始恒为默认主题、`persist: false`（持久化改由 `setTheme`/`initializeTheme` 手动读写 localStorage，与 FOUC 同一键 `theme`），`theme.client` 插件延迟到 `app:suspense:resolve`（异步布局/页面 hydrate 完成后）再 `initializeTheme()` 恢复，干净触发响应式重渲染
- **论坛排序移除"最早"**：`/forum` 社区页"论坛"与"动态/活动"两个标签页的帖子排序删除"最早"选项（社区页两个 panel 一致），并清理对应的 i18n key
- **课程卡片/评论页"返回课程列表"跳转修复**：`/courses` 现为重定向入口（跳至 `/courses/planner`），课程开课信息页与评论页的返回链接改为指向 `/courses/explore`，并携带 `course_type`/`semester`/`stage`/`q` 参数还原探索页筛选状态，不再误跳至规划器
- **排课长课程名/ID 换行显示**：计划器侧边栏课程卡片与课表中原本 `nowrap + ellipsis` 截断的课程名称、课程 ID、section/教室/教师/时间等文本改为允许换行（`overflow-wrap` + `word-break`），悬浮展开时完整可见
- **移动端顶栏与侧边栏布局修复**：手机宽度下顶栏不再被内容挤出，侧边栏由原 `display:none` 改为可打开的滑入式抽屉（顶栏新增汉堡按钮唤起，遮罩点击关闭、点击导航项自动收起）；顶栏搜索框在手机端收起为搜索图标按钮（点击跳搜索页）、语言按钮收起为 globe 图标、主题切换仅保留图标，所有移动端图标尺寸统一缩小；`topbar_logo` 为 4:1 超宽 SVG 会撑爆顶栏，移动端限定其显示宽度防止右侧控件溢出
- **`/forum` 帖子列表横向溢出修复**：帖子卡片的长标题/摘要仅设 `white-space` 换行而未做断词，长文本（URL/英文长词）被撑成 580~607px 宽，把 `body` 滚动宽度顶到 632px，页面出现横向滚动后顶栏右侧图标（主题/语言/头像）被挤出屏幕。给 `CommunityForumPane` 与 `CommunityActivityPane` 的标题/摘要加 `overflow-wrap: anywhere` + `word-break: break-word` 消除溢出，并给卡片加 `overflow: hidden` 兜底
- **排课统计卡移动端压缩**：计划器顶部"已选课程 / 方案数量 / 总学分"三个统计卡在 `<520px` 由单列改回一行三列，手机上不再占三行
- **通用页脚移动端优化**：微信二维码在 `≤1100px`（平板与手机）隐藏（仅桌面宽屏保留）；手机端脚注由纵向单列堆叠改为紧凑布局，品牌信息与链接区并排/流式换行排列，整体高度从约 540px 降至约 290px；修复合区段在平板宽度下对齐不一致的问题（联系区在整行宽度下标题/邮箱/badges 由右左分错改为统一左对齐）；小屏内容区左右 padding 加大以对齐页面主体内容
- **排课工作台移动端优化**（`/courses/planner/<semester>`）：课表 day 列在小屏最小宽从 52px 提至 90px、改为容器内横向滚动拖动查看（大屏仍填满不滚动），课程信息不再被压进极窄列；顶部"已选课程 / 可行方案 / 总学分"统计卡在窄屏保持一行三列并细化窄列（标签不换行、居中、控边距）
- **排课选择页移动端优化**（`/courses/planner`）：顶部"可用学期 / 可用班别 / 最新学期"三个统计卡在手机端由单列堆叠改回一行三列，高度从约 228px 降至约 65px；学期表格横向滚动距离缩短（行 min-width 640→520px、年份列 128→96px），仍可在小屏拖动查看
- **帖子详情页删除按钮无效修复**：`/forum/posts/[id]` 的确认弹窗错误地用 `v-if` 控制组件渲染而未绑定 `:show` prop，而 `ConfirmModal` 内部以 `show` 控制弹窗遮罩显示（默认 `false`），导致点击删除后确认框从不弹出、看起来"删除没有效"。改为与评论删除一致的 `:show` + `@close` 用法，确认弹窗恢复正常

## [0.2.1] - 2026-08-17

### Added

- **语义色 token**：新增 `--semantic-purple` 及 `--success/-warning/-error/-info/-purple-color`、`-background` 等别名块；primary 按钮统一 `--btn-primary-bg` + `--text-inverse`（新增 `--interactive-hover` 等交互 token）
- **课程图谱独立 URL**：课程图谱从 `/courses` 迁至 `/courses/graph`，`/courses` 作为课程板块入口重定向至 `/courses/planner`
- **顶栏 logo hover 卡片**（复刻原排课助手）：悬停时卡片突出顶栏下方并上浮，logo 放大
- **顶栏主题切换控件**（复刻原排课助手 darkmode-toggle）：expand 动画太阳/月亮图标 + 滑动开关，点击在 `keguang-blue` / `deep-dark` 间互切
- **顶栏语言切换下拉菜单**：双按钮 → globe 图标 + 当前语言单按钮 + 下拉选项（当前项勾选），点击外部关闭
- **账户页更换邮箱表单样式补齐**：切换按钮由浏览器默认样式改为次级按钮（边框 + 交互色 + hover/展开激活态），展开表单改为 `--surface-secondary` 卡片
- i18n 新增 `common.theme.label/light/dark`

### Changed

- **全组件硬编码颜色 token 化**：forum、feedback、scheduler、admin 图表、academic-map、common、ui、home、identity、setting、user、matching、contest、profile 等全部组件与页面的硬编码颜色统一替换为主题变量（`--surface-*` / `--text-*` / `--border-*` / `--interactive-*` / `--semantic-*` / `--shadow-*` 等），深色主题下不再有亮色残留
- **四页宽度统一**：Planner / Explore / Academic Map / Course Map 四页 `max-width` 统一为 1100px、水平内边距统一 20px，切换页面时导航按钮位置不再跳变
- **顶栏高度 84→64px**：顶栏与内容区偏移同步
- **搜索框图标 lucide 化**：`SearchDropdown.vue` 全部 emoji 替换为 lucide 图标
- **通用页脚优化**：配色/边框/间隔对齐深色主题；二维码白色卡片 96px + `loading="lazy"`；邮箱链接 `📧` emoji → `lucide:mail` 图标；内容区与全站 1100px 断点/内边距统一
- **账户页邮箱验证徽标统一**：`已验证` / `未验证` 均改为纯文字胶囊徽标（绿/黄圆角底），任意窗口宽度下与邮箱地址保持同一排
- **账户页操作按钮同排**：`重新发送验证邮件`（未验证时）与 `更换邮箱地址` 合并到同一操作行
- **账户页垂直节奏压缩**：section 间距、标题边距、表单组/操作区边距与按钮 padding 整体收紧
- **全局装饰性 emoji → lucide 图标**：`ForgotPassword`、`IdentityRequestForm`、`IdentitySelector`、`AccountSettings`、`Register`、`ThemeSettings`、`matching/projects/create` 7 个文件，统一 `<Icon name="lucide:...">` 并带 `aria-hidden` / 对齐样式
- **排课求解提示 emoji → lucide 图标**：`SchedulerDashboard` 求解提示（信息/警告/错误）替换，en/zh 文案精简
- **i18n 扫描白名单**：10 个含中文说明注释的组件加入 `i18n-scan-allowlist.json`

### Fixed

- **顶栏主题切换控件 4 个 bug**：全局按钮规则撑高紧凑控件（统一 `min-height: 0` 重置）；SVG `clipPath` 属性大小写（须为 `clip-path`）致月亮裁切不生效；knob 基准位移叠加致超出轨道；`--text-inverse` 在深色主题为近黑色致 knob 变黑、off 轨道浅色下不可见
- **头像菜单修复**：图标改 lucide；`font: inherit` 简写致字体异常 → `font-family: inherit`；头像 hover 热区 240px→100%（原横跨语言按钮下方，选语言时误触发头像菜单）
- **月亮图标深色 hover 保持黄色**：修复通用 hover 规则（`--interactive-active` 蓝色）覆盖深色主题下月亮图标 hover 变蓝的问题
- **banned 格可见性**：筛选（banned）格在非编辑模式始终渲染（保持可见），仅编辑模式可点击切换

### Notes

- **刻意保留的硬编码（均带注释说明）**：PDF/Office 查看器白底、全屏图片查看器恒定深色、动态头像 pastel 色板、课程学科彩色节点文字、8 色图表分类色板、搜索关键词高亮、白色 toggle knob 等——因 token 无法表达或需跨主题恒定而刻意保留

## [0.2.0] - 2026-08-16

### 主题系统

- **新增深色主题 `deep-dark`（深邃黑）**：深蓝黑背景 + 科广蓝强调色，与 `keguang-blue` 同源配色；FOUC 防护（首屏前应用主题）、原生控件 `color-scheme` 同步；设置页深色分类可选
- **深色适配补齐**：顶栏 logo、设置页、课程详情/开课信息/评论页的硬编码颜色改为主题变量，深色下不再有亮色残留
- 修复设置页自动深色模式的 3 个 bug（不存在的主题 id 引用、事件监听清理失效、初始判断恒为 false）

### 课程板块

- **排课助手迁移**：原 `CoursePlan.search` 的核心功能（课表求解、课程收藏、冲突检测）迁入 `/courses/planner`；新增求解器与购物车模块及配套测试；游客使用本地购物车，登录用户 JWT 接口持久化
- **排课工作台全面复刻原版交互**：求解提示遮罩、侧边栏底部功能栏、课表与底部控制栏、侧边栏课程卡压缩 + 课程信息浮窗、课程购物车面板、整体布局细节（可拖拽侧边栏并记忆宽度、banned 格增强、标题栏压缩等）
- **购物车操作乐观更新**：课程/bundle/层 toggle 点击即反馈，后端确认失败自动回滚
- **状态持久化**：方案编号按学期记忆、显示偏好全局记忆、侧边栏宽度记忆（均 localStorage）
- **图标方案统一**：安装本地 lucide 图标集，排课板块全部图标统一为 `<Icon name="lucide:...">`，并修复图标加载 404 问题
- **课程宇宙图谱**：前置/共修/互斥逻辑节点、路由连线、悬停高亮、拖拽平移，含回归测试
- **课程探索与详情**：课程探索页、课程详情与评论、开课信息、学季筛选
- **学术地图**：学术要求矩阵、进度计算、专业标签
- **排课热度**：课程热度信号、热度历史曲线

### 管理后台

- Admin 控制台：反馈审核、合并请求、身份核验、用户/内容管理、可视化图表（`/admin`）

### 部署与稳定性

- 不可变前端发布：`.incoming/<sha>` 目录 + 原子 `current` 符号链接切换 + PM2 进程健康校验
- 原生 OpenSSH 部署、锁竞争处理、回滚身份校验
- 生产与开发环境分离部署工作流
- 修复排课购物车竞态、排课认证恢复、课表/地图几何问题

## [0.1.2] - 2025-04-16

- 修复 JWT 令牌问题
- 支持发帖与查看帖子
- 图片上传实现上传，尚未关联到帖子

## [0.1.1] - 2025-04-14

- 更新自动化版本管理（standard-version）

## [0.1.0] - 2025-04-14

### 初始功能

- 测试版本发布
- 用户注册和登录功能
- 基础页面结构
- 前后端注册和登录打通

---

*说明：早期 0.1.x 记录来自 `version.ts` 与旧 `docs/CHANGELOG.md`（现已合并删除）；更早的历史提交未按版本整理，如需完整提交历史请参阅 `git log`。*
