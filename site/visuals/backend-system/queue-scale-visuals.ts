import { item, p, scene, visual, type VisualData } from "./shared";

export const QUEUE_SCALE_VISUALS = {
  enqueue: visual(
    "queue",
    p("图片转码任务队列", "Image-transcoding queue"),
    [
      p("请求内处理", "Process in request"),
      p("写入队列", "Enqueue job"),
      p("查看任务状态", "Track job"),
    ],
    [
      scene(
        p("上传 hero.mov", "Upload hero.mov"),
        [
          item(p("HTTP 请求", "HTTP request"), p("等待转码 48s", "waits 48s"), "active"),
          item(p("页面", "page"), p("超时", "times out"), "error"),
          item(p("转码结果", "output"), p("状态不明", "unknown"), "error"),
        ],
        p("耗时任务占住用户请求", "Long work occupies the user request"),
        p("用户不知道任务是否还在运行。", "The user cannot tell whether work continues."),
      ),
      scene(
        p("job transcode_81", "job transcode_81"),
        [
          item(p("生产者", "producer"), p("写入任务", "writes job"), "active"),
          item(p("队列", "queue"), p("等待消费者", "waits for consumer"), "active"),
          item(p("接口响应", "API response"), p("返回任务 ID", "returns job id"), "success"),
        ],
        p("队列确认任务已接收", "The queue confirms receipt"),
        p("入队把“已接收”与“已处理”分成两个状态。", "Enqueue separates accepted from completed."),
      ),
      scene(
        p("transcode_81 · done", "transcode_81 · done"),
        [
          item(p("队列", "queue"), p("任务已取出", "job taken"), "success"),
          item(p("消费者", "consumer"), p("转码完成", "transcode complete"), "success"),
          item(p("页面状态", "page status"), p("可下载", "download ready"), "success"),
        ],
        p("任务 ID 串起入队、处理与结果", "The job id connects enqueue, processing, and result"),
        p(
          "验收同时检查入队证据和最终完成状态。",
          "Verify both queue receipt and final completion.",
        ),
      ),
    ],
  ),
  "message-consumer": visual(
    "queue",
    p("邮件消息队列", "Email message queue"),
    [
      p("无人消费", "No consumer"),
      p("接收与确认", "Receive and acknowledge"),
      p("失败重投", "Redelivery"),
    ],
    [
      scene(
        p("email queue", "email queue"),
        [
          item(p("消息 41", "message 41"), p("ready", "ready"), "active"),
          item(p("消息 42", "message 42"), p("ready", "ready"), "active"),
          item(p("消费者数量", "consumers"), p("0", "0"), "error"),
        ],
        p("队列深度持续增加", "Queue depth keeps increasing"),
        p(
          "生产者发送成功，但没有应用取出处理。",
          "Publishing succeeds, but no application consumes messages.",
        ),
      ),
      scene(
        p("consumer mailer-2", "consumer mailer-2"),
        [
          item(p("消息 41", "message 41"), p("processing", "processing"), "active"),
          item(p("消息 42", "message 42"), p("ready", "ready"), "idle"),
          item(p("确认", "ack"), p("完成后发送", "sent after completion"), "active"),
        ],
        p("监控显示消费者、未确认数与速率", "Metrics show consumers, unacked count, and rate"),
        p(
          "消费者接收、处理，再用确认告诉队列可以移除。",
          "The consumer receives, processes, then acknowledges.",
        ),
      ),
      scene(
        p("message 42 redelivered", "message 42 redelivered"),
        [
          item(p("消费者 A", "consumer A"), p("处理中退出", "exits during work"), "error"),
          item(p("队列", "queue"), p("消息重新可用", "message ready again"), "active"),
          item(p("消费者 B", "consumer B"), p("接管并确认", "takes over and acks"), "success"),
        ],
        p("同一消息可能再次送达", "The same message may be redelivered"),
        p(
          "消费者还要让处理逻辑能够安全应对重复消息。",
          "Consumer logic must handle duplicate delivery safely.",
        ),
      ),
    ],
  ),
  backpressure: visual(
    "queue",
    p("事件处理队列", "Event-processing queue"),
    [
      p("上游过快", "Producer too fast"),
      p("反馈减速", "Signal slowdown"),
      p("维持边界", "Hold a bound"),
    ],
    [
      scene(
        p("10,000 条/秒", "10,000 msg/s"),
        [
          item(p("生产者", "producer"), p("持续全速发送", "keeps full speed"), "active"),
          item(p("消费者", "consumer"), p("只能处理 2,000/s", "handles 2,000/s"), "blocked"),
          item(p("队列内存", "queue memory"), p("不断增长", "keeps growing"), "error"),
        ],
        p("输入速率长期高于处理速率", "Input rate stays above processing rate"),
        p("没有反馈时，未处理工作会挤满内存。", "Without feedback, pending work fills memory."),
      ),
      scene(
        p("flow / prefetch=100", "flow / prefetch=100"),
        [
          item(p("下游", "downstream"), p("报告已到上限", "reports capacity reached"), "active"),
          item(p("上游", "upstream"), p("暂停或降低速率", "pauses or slows"), "blocked"),
          item(p("未确认消息", "unacked"), p("最多 100", "max 100"), "active"),
        ],
        p("压力从下游反向传回上游", "Pressure travels back upstream"),
        p("发送速度开始服从实际处理能力。", "Sending rate follows downstream capacity."),
      ),
      scene(
        p("稳定运行", "Stable operation"),
        [
          item(p("生产速率", "publish rate"), p("≈ 2,000/s", "≈ 2,000/s"), "success"),
          item(p("处理速率", "consume rate"), p("≈ 2,000/s", "≈ 2,000/s"), "success"),
          item(p("队列内存", "queue memory"), p("保持边界", "bounded"), "success"),
        ],
        p("观察速率、队列深度与内存", "Observe rates, depth, and memory"),
        p(
          "背压控制堆积，但不会凭空增加消费者容量。",
          "Backpressure bounds growth; it does not create capacity.",
        ),
      ),
    ],
  ),
  "circuit-breaker": visual(
    "resilience",
    p("订单服务调用支付服务", "Order service calling payments"),
    [p("Closed", "Closed"), p("Open", "Open"), p("Half-Open", "Half-Open")],
    [
      scene(
        p("正常转发", "Normal forwarding"),
        [
          item(p("订单请求", "order request"), p("通过熔断器", "passes breaker"), "active"),
          item(p("支付服务", "payment service"), p("200 OK", "200 OK"), "success"),
          item(p("熔断状态", "breaker"), p("Closed", "Closed"), "success"),
        ],
        p("成功率与延迟都在阈值内", "Success and latency remain within threshold"),
        p("依赖健康时，请求正常通过。", "Requests pass while the dependency is healthy."),
      ),
      scene(
        p("连续失败", "Repeated failures"),
        [
          item(p("支付服务", "payment service"), p("超时 / 5xx", "timeout / 5xx"), "error"),
          item(p("熔断器", "breaker"), p("Open · 暂停转发", "Open · stops forwarding"), "blocked"),
          item(p("订单页面", "checkout"), p("快速失败或降级", "fails fast or degrades"), "active"),
        ],
        p("拒绝数与打开时间可观察", "Rejected calls and open time are observable"),
        p("系统不再让每个请求继续等待故障依赖。", "Requests stop waiting on a failing dependency."),
      ),
      scene(
        p("少量探测", "Limited probe"),
        [
          item(p("熔断器", "breaker"), p("Half-Open", "Half-Open"), "active"),
          item(p("探测请求", "probe"), p("1 个成功", "1 succeeds"), "success"),
          item(p("后续流量", "later traffic"), p("逐步恢复", "gradually resumes"), "success"),
        ],
        p("恢复探测决定关闭或重新打开", "A recovery probe closes or reopens the breaker"),
        p(
          "熔断负责隔离连续失败，不替代超时和重试策略。",
          "Circuit breaking isolates repeated failure; timeout and retry still matter.",
        ),
      ),
    ],
  ),
  lease: visual(
    "resilience",
    p("账单任务领导者租约", "Billing-job leader lease"),
    [
      p("同时竞争", "Compete"),
      p("持有并续租", "Hold and renew"),
      p("过期接管", "Expire and take over"),
    ],
    [
      scene(
        p("每天 09:00", "Daily at 09:00"),
        [
          item(p("实例 A", "instance A"), p("准备生成账单", "ready to bill"), "active"),
          item(p("实例 B", "instance B"), p("也准备执行", "also ready"), "active"),
          item(p("重复任务风险", "duplicate risk"), p("可能执行两次", "may run twice"), "error"),
        ],
        p("两个实例都能看见同一计划", "Both instances observe the same schedule"),
        p("没有协调时，定时任务会重复执行。", "Without coordination, the job can run twice."),
      ),
      scene(
        p("lease billing-leader", "lease billing-leader"),
        [
          item(p("持有者", "holder"), p("instance A", "instance A"), "success"),
          item(p("续租时间", "renewed"), p("08:59:58", "08:59:58"), "active"),
          item(p("实例 B", "instance B"), p("等待租约", "waits for lease"), "blocked"),
        ],
        p("租约记录持有者、时长与续租时间", "The lease records holder, duration, and renewal"),
        p(
          "只有当前持有者执行任务，并持续证明自己仍存活。",
          "Only the current holder runs the job and renews ownership.",
        ),
      ),
      scene(
        p("A 停止续租", "A stops renewing"),
        [
          item(p("旧租约", "old lease"), p("已过期", "expired"), "error"),
          item(p("实例 B", "instance B"), p("取得代次 42", "gets token 42"), "success"),
          item(p("实例 A", "instance A"), p("代次 41 被拒绝", "token 41 rejected"), "blocked"),
        ],
        p("写入目标原子拒绝小于当前值的代次", "The write target atomically rejects stale tokens"),
        p(
          "租约允许接管，递增代次阻止旧持有者继续写入。",
          "The lease permits takeover; fencing rejects writes from an old holder.",
        ),
      ),
    ],
  ),
  "distributed-system": visual(
    "instances",
    p("订单与库存跨节点协作", "Orders and inventory across nodes"),
    [
      p("跨服务调用", "Cross-service call"),
      p("网络部分失败", "Partial network failure"),
      p("对账收敛", "Reconcile"),
    ],
    [
      scene(
        p("创建订单", "Create order"),
        [
          item(p("order-api", "order-api"), p("写入 order_42", "writes order_42"), "success"),
          item(p("网络", "network"), p("请求 inventory", "calls inventory"), "active"),
          item(p("inventory-api", "inventory-api"), p("准备扣库存", "ready to decrement"), "idle"),
        ],
        p("不同节点只能通过网络交换信息", "Nodes exchange information over the network"),
        p(
          "一次用户操作跨越了两个独立运行节点。",
          "One user action spans independent runtime nodes.",
        ),
      ),
      scene(
        p("响应在途中丢失", "Response lost in transit"),
        [
          item(
            p("order-api", "order-api"),
            p("不知道库存结果", "does not know stock result"),
            "error",
          ),
          item(p("网络", "network"), p("超时", "times out"), "error"),
          item(
            p("inventory-api", "inventory-api"),
            p("可能已经扣减", "may have decremented"),
            "active",
          ),
        ],
        p("节点仍运行，但通信结果不确定", "Nodes run, but communication is uncertain"),
        p(
          "分布式失败可能只影响流程的一部分。",
          "Distributed failure can affect only part of a workflow.",
        ),
      ),
      scene(
        p("幂等重试 + 对账", "Idempotent retry + reconciliation"),
        [
          item(p("关联 ID", "correlation id"), p("order_42", "order_42"), "active"),
          item(p("库存结果", "inventory result"), p("已确认", "confirmed"), "success"),
          item(p("订单状态", "order status"), p("已收敛", "converged"), "success"),
        ],
        p("日志与状态最终指向同一操作", "Logs and state converge on the same operation"),
        p(
          "系统用重试、幂等和对账处理网络不确定性。",
          "Retry, idempotency, and reconciliation handle network uncertainty.",
        ),
      ),
    ],
  ),
  "single-instance": visual(
    "instances",
    p("单实例 Web 服务", "Single-instance web service"),
    [p("一个副本", "One replica"), p("实例重启", "Instance restarts"), p("恢复服务", "Recover")],
    [
      scene(
        p("replicas = 1", "replicas = 1"),
        [
          item(p("负载入口", "traffic"), p("全部到 web-1", "all to web-1"), "active"),
          item(p("web-1", "web-1"), p("Healthy", "Healthy"), "success"),
          item(p("备用实例", "standby"), p("不存在", "none"), "idle"),
        ],
        p("平台显示运行副本数为 1", "The platform shows one running replica"),
        p("结构简单，但所有实时流量依赖同一个实例。", "All live traffic depends on one instance."),
      ),
      scene(
        p("web-1 restarting", "web-1 restarting"),
        [
          item(p("web-1", "web-1"), p("Unavailable", "Unavailable"), "error"),
          item(p("用户请求", "requests"), p("没有可转发目标", "no target"), "blocked"),
          item(p("进程内任务", "in-memory jobs"), p("随实例退出", "lost on exit"), "error"),
        ],
        p("重启窗口内健康实例数为 0", "Healthy instance count reaches 0 during restart"),
        p(
          "单个实例停止时，没有同服务副本接住流量。",
          "No sibling replica can receive traffic during the stop.",
        ),
      ),
      scene(
        p("web-1 healthy", "web-1 healthy"),
        [
          item(p("web-1", "web-1"), p("重新就绪", "ready again"), "success"),
          item(p("外部数据库", "external database"), p("数据仍存在", "data remains"), "success"),
          item(p("用户请求", "requests"), p("恢复", "resume"), "success"),
        ],
        p("就绪探针与外部持久化共同验证", "Readiness and external persistence provide evidence"),
        p(
          "单实例描述副本数量，不等于数据一定只在内存里。",
          "Single-instance describes replica count, not storage durability.",
        ),
      ),
    ],
  ),
  "multi-instance": visual(
    "instances",
    p("多实例 Web 服务", "Multi-instance web service"),
    [
      p("三个副本", "Three replicas"),
      p("本地状态冲突", "Local-state conflict"),
      p("共享状态", "Shared state"),
    ],
    [
      scene(
        p("replicas = 3", "replicas = 3"),
        [
          item(p("负载均衡", "load balancer"), p("分发请求", "distributes traffic"), "active"),
          item(p("web-1 / web-2", "web-1 / web-2"), p("Healthy", "Healthy"), "success"),
          item(p("web-3", "web-3"), p("Healthy", "Healthy"), "success"),
        ],
        p("请求日志出现多个实例 ID", "Request logs show several instance IDs"),
        p("同一服务的多个副本共同承载流量。", "Multiple replicas of one service share traffic."),
      ),
      scene(
        p("登录状态只在 web-1", "Session only on web-1"),
        [
          item(
            p("第一次请求", "first request"),
            p("到 web-1 · 已登录", "web-1 · signed in"),
            "success",
          ),
          item(
            p("第二次请求", "second request"),
            p("到 web-2 · 无状态", "web-2 · no session"),
            "error",
          ),
          item(p("用户页面", "user page"), p("偶发掉登录", "random sign-out"), "error"),
        ],
        p("实例切换后状态不一致", "State differs after routing to another instance"),
        p("进程内状态不能自动跨副本共享。", "In-memory state is not shared across replicas."),
      ),
      scene(
        p("共享 Session / 数据库", "Shared session / database"),
        [
          item(p("web-1", "web-1"), p("读取 session_7", "reads session_7"), "success"),
          item(p("web-2", "web-2"), p("读取同一状态", "reads same state"), "success"),
          item(p("web-3 停止", "web-3 stops"), p("其余仍服务", "others keep serving"), "success"),
        ],
        p("跨实例请求得到一致身份结果", "Requests across replicas see the same identity"),
        p(
          "多实例提高服务冗余，但数据库和协调仍要单独设计。",
          "Multiple instances add service redundancy; data and coordination remain separate.",
        ),
      ),
    ],
  ),
  "audit-log": visual(
    "observability",
    p("管理员权限审计记录", "Admin permission audit"),
    [p("只有结果", "Result only"), p("记录操作", "Record action"), p("按对象追查", "Trace object")],
    [
      scene(
        p("user_42 变成管理员", "user_42 became admin"),
        [
          item(p("应用日志", "app log"), p("permission updated", "permission updated"), "active"),
          item(p("操作者", "actor"), p("未知", "unknown"), "error"),
          item(p("来源与时间", "source and time"), p("无法确认", "unknown"), "error"),
        ],
        p("系统只留下结果，没有操作上下文", "Only the result remains, without action context"),
        p(
          "团队无法回答是谁在什么时候改了权限。",
          "The team cannot identify who changed the role or when.",
        ),
      ),
      scene(
        p("audit event 981", "audit event 981"),
        [
          item(p("操作者", "actor"), p("admin_7", "admin_7"), "success"),
          item(
            p("动作与对象", "action and object"),
            p("role.update · user_42", "role.update · user_42"),
            "active",
          ),
          item(p("结果", "result"), p("success · 16:42", "success · 16:42"), "success"),
        ],
        p(
          "请求身份、资源、动作、来源和结果同条记录",
          "Identity, resource, action, source, and result share one event",
        ),
        p(
          "审计日志保留可追查的安全相关操作顺序。",
          "The audit log preserves a traceable action sequence.",
        ),
      ),
      scene(
        p("筛选 user_42", "Filter user_42"),
        [
          item(p("16:42", "16:42"), p("admin_7 提升权限", "admin_7 raised role"), "active"),
          item(p("16:51", "16:51"), p("admin_9 撤销权限", "admin_9 reverted role"), "success"),
          item(p("来源 IP", "source IP"), p("已受控展示", "shown with access control"), "idle"),
        ],
        p("按对象和时间得到完整操作链", "Filtering by object and time reveals the action chain"),
        p(
          "能回答谁、何时、对什么做了什么及结果。",
          "The record answers who, when, what, action, and outcome.",
        ),
      ),
    ],
  ),
  "load-testing": visual(
    "observability",
    p("结账接口负载测试", "Checkout load test"),
    [
      p("建立基线", "Set baseline"),
      p("模拟峰值", "Run peak load"),
      p("对照阈值", "Check threshold"),
    ],
    [
      scene(
        p("单请求检查", "Single-request check"),
        [
          item(p("并发用户", "virtual users"), p("1", "1"), "idle"),
          item(p("p95 延迟", "p95 latency"), p("120 ms", "120 ms"), "success"),
          item(p("错误率", "error rate"), p("0%", "0%"), "success"),
        ],
        p("功能可用，但没有容量证据", "Function works, but capacity is unknown"),
        p("一次点击不能说明活动峰值下的表现。", "One request does not represent peak traffic."),
      ),
      scene(
        p("预计峰值 500 VUs", "Expected peak 500 VUs"),
        [
          item(p("负载脚本", "load script"), p("浏览→加购→结账", "browse→cart→checkout"), "active"),
          item(p("请求速率", "request rate"), p("2,400/min", "2,400/min"), "active"),
          item(p("运行环境", "environment"), p("接近生产配置", "production-like"), "active"),
        ],
        p("负载、持续时间和用户路径都被记录", "Load, duration, and user path are recorded"),
        p("系统在可复现的预期流量下运行。", "The system runs under reproducible expected traffic."),
      ),
      scene(
        p("验收报告", "Acceptance report"),
        [
          item(p("p95 延迟", "p95 latency"), p("780 ms ≤ 1s", "780 ms ≤ 1s"), "success"),
          item(p("错误率", "error rate"), p("0.4% ≤ 1%", "0.4% ≤ 1%"), "success"),
          item(p("吞吐量", "throughput"), p("2,380/min", "2,380/min"), "success"),
        ],
        p("结果同时写明负载和阈值", "Results include both load and thresholds"),
        p(
          "报告证明这次条件下达标，不保证生产永不故障。",
          "The run meets its thresholds; production is not guaranteed.",
        ),
      ),
    ],
  ),
  "message-queue": visual(
    "queue",
    p("报表导出任务链路", "Report export job path"),
    [p("提交导出", "Submit export"), p("任务入队", "Job queued"), p("查看结果", "Check result")],
    [
      scene(
        p("无队列缓冲", "No queue buffering"),
        [
          item(
            p("导出请求", "export request"),
            p("等待文件生成", "waits for file generation"),
            "active",
          ),
          item(
            p("生成任务", "generation task"),
            p("占用当前请求", "runs inside the request"),
            "error",
          ),
          item(p("用户页面", "page"), p("一直转圈", "spinning"), "error"),
        ],
        p("耗时工作拖住页面请求", "Long-running work delays the page request"),
        p(
          "任何下游卡顿都会直接传导到前端用户界面。",
          "Downstream latency directly impacts frontend users.",
        ),
      ),
      scene(
        p("任务进入队列", "Job enters queue"),
        [
          item(p("导出接口", "export API"), p("写入 export_104", "writes export_104"), "active"),
          item(p("消息队列", "message queue"), p("暂存缓冲中", "buffered"), "active"),
          item(p("接口响应", "API response"), p("返回任务编号", "returns task ID"), "success"),
        ],
        p("接口响应与文件生成分开", "API response and file generation are separated"),
        p(
          "页面看到“已排队”，而不是误以为导出已经完成。",
          "The page shows queued instead of pretending the export is complete.",
        ),
      ),
      scene(
        p("消费者按能力拉取", "Consumer pulls work"),
        [
          item(p("消息队列", "message queue"), p("任务派发中", "dispatching"), "success"),
          item(p("导出 Worker", "export worker"), p("生成文件", "builds file"), "success"),
          item(p("任务状态", "task status"), p("completed", "completed"), "success"),
        ],
        p("同一任务编号串起处理记录", "One task ID links processing records"),
        p(
          "最终状态和下载结果必须能用 export_104 查到。",
          "The final state and download result must be traceable through export_104.",
        ),
      ),
    ],
    "queue-task",
  ),
  "database-migration": visual(
    "data",
    p("users 表分步迁移", "Staged users-table migration"),
    [
      p("检查旧行", "Inspect old rows"),
      p("兼容并回填", "Add and backfill"),
      p("收紧约束", "Enforce constraint"),
    ],
    [
      scene(
        p("直接增加必填约束", "Add the required constraint directly"),
        [
          item(
            p("ALTER TABLE", "ALTER TABLE"),
            p("无默认值 NOT NULL", "NOT NULL without default"),
            "active",
          ),
          item(p("存量数据", "legacy rows"), p("校验失败", "check failed"), "error"),
          item(p("迁移结果", "migration result"), p("执行被拒绝", "change rejected"), "error"),
        ],
        p("破坏性变更未做存量兼容", "Destructive edit lacks backward compatibility"),
        p(
          "没有版本记录和兼容步骤，失败后也难以复现。",
          "Without versioned, compatible steps, the failure is hard to reproduce.",
        ),
      ),
      scene(
        p("0002_add_status_nullable.sql", "0002_add_status_nullable.sql"),
        [
          item(p("版本记录", "migration log"), p("写入版本号 v2", "record v2 applied"), "active"),
          item(p("新增列", "add column"), p("先允许 NULL", "nullable first"), "active"),
          item(
            p("数据回填", "backfill"),
            p("按业务规则补值", "fills values by business rule"),
            "success",
          ),
        ],
        p("结构变更与代码提交同步", "Schema changes synchronized with git commit"),
        p(
          "按顺序执行并留下记录，才能比较各环境到达了哪个版本。",
          "Ordered, recorded steps reveal which version each environment reached.",
        ),
      ),
      scene(
        p("约束已验证", "Constraint verified"),
        [
          item(
            p("用户表结构", "user schema"),
            p("status 已设为必填", "status is required"),
            "success",
          ),
          item(p("空值检查", "NULL check"), p("NULL = 0", "NULL = 0"), "success"),
          item(
            p("迁移历史", "migration history"),
            p("版本记录完整", "versions recorded"),
            "success",
          ),
        ],
        p(
          "旧行仍在、空值归零、约束生效",
          "Legacy rows remain, NULL is zero, and the constraint is active",
        ),
        p(
          "这些证据只验收本次迁移，不承诺所有变更都可逆。",
          "This evidence accepts this migration; it does not make every change reversible.",
        ),
      ),
    ],
    "migration",
  ),
} as const satisfies Record<string, VisualData>;
