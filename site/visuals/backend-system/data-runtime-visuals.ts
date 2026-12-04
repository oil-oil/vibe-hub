import { item, p, scene, visual, type VisualData } from "./shared";

export const DATA_RUNTIME_VISUALS = {
  transaction: visual(
    "data",
    p("订单事务记录", "Order transaction record"),
    [
      p("部分失败", "Partial failure"),
      p("放进事务", "Use transaction"),
      p("整体结果", "Whole result"),
    ],
    [
      scene(
        p("订单 2048", "Order 2048"),
        [
          item(p("orders", "orders"), p("已创建", "created"), "success"),
          item(p("stock", "stock"), p("写入失败", "write failed"), "error"),
          item(p("提交状态", "commit"), p("留下半套数据", "partial data remains"), "error"),
        ],
        p("错误发生在第二次写入", "The second write failed"),
        p("用户看见订单，但库存没有扣减。", "The order exists, but stock was not reduced."),
      ),
      scene(
        p("BEGIN … COMMIT", "BEGIN … COMMIT"),
        [
          item(p("orders", "orders"), p("等待提交", "pending commit"), "active"),
          item(p("stock", "stock"), p("等待提交", "pending commit"), "active"),
          item(
            p("事务边界", "transaction"),
            p("两次写入属于同一组", "both writes are grouped"),
            "active",
          ),
        ],
        p("任一步失败都会触发 ROLLBACK", "Any failed step triggers ROLLBACK"),
        p(
          "数据库先保留中间结果，不把半套状态当成成功。",
          "The database keeps intermediate work from becoming partial success.",
        ),
      ),
      scene(
        p("COMMIT / ROLLBACK", "COMMIT / ROLLBACK"),
        [
          item(p("orders", "orders"), p("一起保存或撤销", "saved or undone together"), "success"),
          item(p("stock", "stock"), p("一起保存或撤销", "saved or undone together"), "success"),
          item(p("最终状态", "final state"), p("只有完整结果", "whole result only"), "success"),
        ],
        p("复查订单与库存记录", "Inspect order and stock records"),
        p("失败后两张表都不留下半成品。", "Neither table keeps a partial result after failure."),
      ),
    ],
  ),
  atomicity: visual(
    "data",
    p("库存扣减现场", "Inventory decrement"),
    [
      p("读后再写", "Read then write"),
      p("原子更新", "Atomic update"),
      p("检查结果", "Verify result"),
    ],
    [
      scene(
        p("剩余 1 件", "1 item left"),
        [
          item(p("请求 A", "Request A"), p("读到 1", "reads 1"), "active"),
          item(p("请求 B", "Request B"), p("也读到 1", "also reads 1"), "active"),
          item(
            p("最终库存", "final stock"),
            p("可能被重复扣减", "may be decremented twice"),
            "error",
          ),
        ],
        p("两个请求看见同一个旧值", "Both requests observe the same old value"),
        p(
          "拆开的读和写留下了可被竞争的中间状态。",
          "Separated read and write expose an intermediate state.",
        ),
      ),
      scene(
        p("一个不可分割的更新", "One indivisible update"),
        [
          item(p("条件", "condition"), p("库存必须 > 0", "stock must be > 0"), "active"),
          item(
            p("更新", "update"),
            p("扣减与判断一起执行", "check and decrement together"),
            "active",
          ),
          item(
            p("失败请求", "losing request"),
            p("得到明确失败", "gets a clear failure"),
            "blocked",
          ),
        ],
        p("数据库或原子操作返回成功/失败", "The atomic operation returns success or failure"),
        p(
          "外部只能看见扣减前或扣减后的完整状态。",
          "Observers see a complete before or after state.",
        ),
      ),
      scene(
        p("并发复验", "Concurrent verification"),
        [
          item(p("成功数", "successes"), p("1", "1"), "success"),
          item(p("失败数", "failures"), p("1", "1"), "success"),
          item(p("最终库存", "final stock"), p("0", "0"), "success"),
        ],
        p("重复并发运行仍得到同一结果", "Repeated concurrent runs keep the same result"),
        p(
          "故意让一步失败，也不会留下部分结果。",
          "Forcing one step to fail leaves no partial result.",
        ),
      ),
    ],
  ),
  "database-write": visual(
    "data",
    p("资料保存记录", "Profile save record"),
    [
      p("页面先报成功", "UI says success early"),
      p("等待写入", "Await the write"),
      p("刷新复查", "Refresh and verify"),
    ],
    [
      scene(
        p("保存 profile_7", "Save profile_7"),
        [
          item(p("页面提示", "page message"), p("保存成功", "saved"), "success"),
          item(p("数据库记录", "database record"), p("仍是旧内容", "still old"), "error"),
          item(p("写入任务", "write task"), p("尚未完成", "not completed"), "active"),
        ],
        p("成功提示早于写入结果", "The success message appears before the write result"),
        p(
          "刷新后内容消失，说明并没有完成落库。",
          "The content disappears after refresh because the write did not finish.",
        ),
      ),
      scene(
        p("等待 INSERT / COMMIT", "Await INSERT / COMMIT"),
        [
          item(p("请求", "request"), p("保持处理中", "stays pending"), "active"),
          item(p("数据库", "database"), p("执行并提交", "writes and commits"), "active"),
          item(p("响应", "response"), p("按真实结果返回", "uses the real result"), "idle"),
        ],
        p("数据库返回主键或错误", "The database returns an id or an error"),
        p(
          "页面只在已提交后显示成功，失败则保留输入。",
          "The page reports success only after commit and keeps input on failure.",
        ),
      ),
      scene(
        p("重新读取 profile_7", "Read profile_7 again"),
        [
          item(p("数据库记录", "database record"), p("昵称：小林", "name: Aiko"), "success"),
          item(p("刷新请求", "refresh request"), p("读取同一主键", "reads the same id"), "success"),
          item(p("页面", "page"), p("显示已保存内容", "shows saved content"), "success"),
        ],
        p("直接查询与刷新结果一致", "Direct query and refresh agree"),
        p(
          "可观察证据是记录存在且刷新后仍能读到。",
          "The record exists and remains visible after refresh.",
        ),
      ),
    ],
  ),
  idempotency: visual(
    "data",
    p("支付回调处理记录", "Payment webhook record"),
    [
      p("并发送达", "Concurrent delivery"),
      p("原子领取", "Atomic claim"),
      p("复用结果", "Reuse result"),
    ],
    [
      scene(
        p("event pay_928", "event pay_928"),
        [
          item(
            p("第一次回调", "first webhook"),
            p("创建入账记录", "creates payment record"),
            "success",
          ),
          item(
            p("并发回调", "concurrent webhook"),
            p("同时开始处理", "starts at the same time"),
            "error",
          ),
          item(p("订单金额", "order amount"), p("重复入账", "recorded twice"), "error"),
        ],
        p("两个处理器同时收到相同事件", "Two handlers receive the same event together"),
        p(
          "同一操作执行两次，目标结果发生了变化。",
          "Repeating the operation changes the target result.",
        ),
      ),
      scene(
        p("幂等键 pay_928", "Idempotency key pay_928"),
        [
          item(p("唯一键", "unique key"), p("pay_928", "pay_928"), "active"),
          item(
            p("获胜请求", "winner"),
            p("原子取得处理权", "claims processing atomically"),
            "success",
          ),
          item(
            p("其他请求", "other request"),
            p("处理中 / 已处理", "processing / handled"),
            "blocked",
          ),
        ],
        p(
          "唯一约束或幂等记录拦住重复生效",
          "A unique key or idempotency record blocks duplicate effect",
        ),
        p(
          "重试仍能得到结果，但不会再创建一笔。",
          "Retries return a result without creating another payment.",
        ),
      ),
      scene(
        p("最终订单", "Final order"),
        [
          item(p("支付记录", "payment records"), p("1 条", "1"), "success"),
          item(p("订单状态", "order status"), p("已支付", "paid"), "success"),
          item(p("重复响应", "repeat response"), p("返回同一结果", "same result"), "success"),
        ],
        p("让同一个键并发到达至少两次", "Deliver the same key concurrently at least twice"),
        p(
          "验收看目标状态，而不是要求系统完全没有日志。",
          "Verify the target state; logs may still be written.",
        ),
      ),
    ],
  ),
  "side-effect": visual(
    "data",
    p("报价预览与提交", "Quote preview and submit"),
    [
      p("预览也写入", "Preview writes"),
      p("分开计算与提交", "Separate preview and commit"),
      p("重复预览", "Repeat preview"),
    ],
    [
      scene(
        p("点击预览", "Click Preview"),
        [
          item(p("返回报价", "returned quote"), p("¥1,280", "$1,280"), "success"),
          item(p("数据库", "database"), p("新增草稿", "draft inserted"), "error"),
          item(p("邮件", "email"), p("已发送", "sent"), "error"),
        ],
        p("返回值之外还有外部变化", "External state changed beyond the return value"),
        p(
          "用户只是预览，却产生了写库和发送邮件的副作用。",
          "A preview unexpectedly writes data and sends mail.",
        ),
      ),
      scene(
        p("纯计算 + 显式提交", "Pure calculation + explicit submit"),
        [
          item(p("预览函数", "preview"), p("只返回金额", "returns amount only"), "active"),
          item(p("提交按钮", "submit"), p("用户明确触发", "explicit action"), "active"),
          item(p("外部写入", "external write"), p("只在提交后发生", "runs after submit"), "idle"),
        ],
        p("操作边界能从按钮与日志看见", "The action boundary is visible in UI and logs"),
        p(
          "计算和改变外部状态不再藏在同一步里。",
          "Calculation no longer hides an external change.",
        ),
      ),
      scene(
        p("连续预览两次", "Preview twice"),
        [
          item(p("返回报价", "returned quote"), p("两次相同", "same twice"), "success"),
          item(p("数据库新增", "database inserts"), p("0 条", "0"), "success"),
          item(p("邮件发送", "emails sent"), p("0 封", "0"), "success"),
        ],
        p("提交后才出现一条可追踪写入", "One traceable write appears only after submit"),
        p(
          "副作用没有被消灭，而是被放到明确、可验收的动作里。",
          "The side effect is explicit and verifiable, not eliminated.",
        ),
      ),
    ],
  ),
  process: visual(
    "runtime",
    p("服务器进程监视器", "Server process monitor"),
    [
      p("一个进程", "One process"),
      p("拆出任务进程", "Separate worker"),
      p("故障隔离", "Failure isolated"),
    ],
    [
      scene(
        p("PID 410 · web", "PID 410 · web"),
        [
          item(
            p("Web 服务", "Web server"),
            p("处理请求与图片", "handles requests and images"),
            "active",
          ),
          item(p("内存", "memory"), p("共同占用 1.8 GB", "1.8 GB shared workload"), "error"),
          item(p("图片任务", "image job"), p("崩溃拖停服务", "crash stops server"), "error"),
        ],
        p("所有工作在同一个 PID", "All work runs under one PID"),
        p("一个未处理崩溃让整个运行环境退出。", "One unhandled crash exits the whole runtime."),
      ),
      scene(
        p("PID 410 + PID 522", "PID 410 + PID 522"),
        [
          item(
            p("Web 进程", "web process"),
            p("PID 410 · 独立内存", "PID 410 · isolated memory"),
            "active",
          ),
          item(
            p("图片进程", "image process"),
            p("PID 522 · 独立内存", "PID 522 · isolated memory"),
            "active",
          ),
          item(p("任务传递", "job transfer"), p("通过队列或管道", "queue or pipe"), "idle"),
        ],
        p("操作系统分别管理两个执行环境", "The OS manages two execution environments"),
        p("程序把容易失败的工作交给另一个进程。", "Risky work moves to a separate process."),
      ),
      scene(
        p("PID 522 exited", "PID 522 exited"),
        [
          item(p("Web 进程", "web process"), p("仍在响应", "still serving"), "success"),
          item(p("图片进程", "image process"), p("已退出并重启", "exited and restarted"), "error"),
          item(p("用户请求", "user requests"), p("不随它一起中断", "remain available"), "success"),
        ],
        p("进程 ID 与退出状态可分别观察", "PIDs and exit states are observed separately"),
        p(
          "故障被限制在图片处理进程，主服务仍可用。",
          "The image-worker failure does not stop the web process.",
        ),
      ),
    ],
  ),
  thread: visual(
    "runtime",
    p("同一进程内的线程", "Threads inside one process"),
    [
      p("共享状态", "Shared state"),
      p("同步访问", "Synchronize access"),
      p("核对归属", "Verify ownership"),
    ],
    [
      scene(
        p("PID 410", "PID 410"),
        [
          item(p("线程 A", "Thread A"), p("读取 cache=8", "reads cache=8"), "active"),
          item(p("线程 B", "Thread B"), p("也读取 cache=8", "also reads cache=8"), "active"),
          item(p("共享缓存", "shared cache"), p("写入互相覆盖", "writes overwrite"), "error"),
        ],
        p("两个线程共享同一进程内存", "Both threads share process memory"),
        p(
          "共享让通信容易，也让错误能互相影响。",
          "Sharing eases communication but exposes interference.",
        ),
      ),
      scene(
        p("PID 410 · shared lock", "PID 410 · shared lock"),
        [
          item(p("线程 A", "Thread A"), p("持有共享资源", "owns shared resource"), "active"),
          item(p("线程 B", "Thread B"), p("等待访问", "waits"), "blocked"),
          item(
            p("共享缓存", "shared cache"),
            p("一次只允许一个写", "one writer at a time"),
            "idle",
          ),
        ],
        p("线程日志带同一 PID、不同线程 ID", "Logs show one PID and different thread IDs"),
        p(
          "同步规则把共享内存的访问顺序说清楚。",
          "Synchronization makes shared-memory access ordered.",
        ),
      ),
      scene(
        p("完成两次请求", "Two requests complete"),
        [
          item(p("线程 A", "Thread A"), p("done", "done"), "success"),
          item(p("线程 B", "Thread B"), p("done", "done"), "success"),
          item(p("共享缓存", "shared cache"), p("最终值 10", "final value 10"), "success"),
        ],
        p("同一 PID 内可见多个线程", "Multiple threads remain under one PID"),
        p(
          "验收既看并发完成，也看共享状态没有丢失更新。",
          "Verify both completion and shared-state correctness.",
        ),
      ),
    ],
  ),
  coroutine: visual(
    "runtime",
    p("异步请求调度", "Async request scheduling"),
    [
      p("同步等待", "Blocking wait"),
      p("挂起让出", "Suspend and yield"),
      p("恢复合并", "Resume and combine"),
    ],
    [
      scene(
        p("线程 1", "Thread 1"),
        [
          item(p("请求 A", "Request A"), p("等待外部 API 2s", "waits 2s for API"), "active"),
          item(p("请求 B", "Request B"), p("排在后面", "queued behind"), "blocked"),
          item(p("CPU", "CPU"), p("等待期间空闲", "idle while waiting"), "idle"),
        ],
        p("同步等待占住当前执行路径", "Blocking wait occupies the execution path"),
        p("后续任务不能利用这段 I/O 等待时间。", "Later work cannot use the I/O wait."),
      ),
      scene(
        p("协程调度器", "Coroutine scheduler"),
        [
          item(p("协程 A", "Coroutine A"), p("在 await 处挂起", "suspended at await"), "blocked"),
          item(p("协程 B", "Coroutine B"), p("继续发出请求", "continues work"), "active"),
          item(
            p("线程 1", "Thread 1"),
            p("交替运行多个协程", "runs multiple coroutines"),
            "active",
          ),
        ],
        p("暂停点明确让出执行", "An explicit suspension point yields execution"),
        p(
          "同一线程在等待期间可以推进其他协程。",
          "The same thread advances other coroutines during waits.",
        ),
      ),
      scene(
        p("三个响应返回", "Three responses returned"),
        [
          item(p("协程 A", "Coroutine A"), p("恢复", "resumed"), "success"),
          item(p("协程 B", "Coroutine B"), p("恢复", "resumed"), "success"),
          item(p("合并结果", "combined result"), p("一次返回页面", "returned together"), "success"),
        ],
        p("跟踪挂起、恢复和总耗时", "Trace suspension, resumption, and elapsed time"),
        p(
          "I/O 等待被重叠，但 CPU 密集计算不会自动变快。",
          "I/O waits overlap; CPU work is not automatically faster.",
        ),
      ),
    ],
  ),
  lock: visual(
    "runtime",
    p("库存记录的锁", "Inventory record lock"),
    [
      p("同时进入", "Enter together"),
      p("一个持有", "One owner"),
      p("顺序完成", "Complete in order"),
    ],
    [
      scene(
        p("stock_9 = 1", "stock_9 = 1"),
        [
          item(p("请求 A", "Request A"), p("读取并准备扣减", "reads and decrements"), "active"),
          item(p("请求 B", "Request B"), p("同时读取", "reads concurrently"), "active"),
          item(p("最终库存", "final stock"), p("可能出现 -1", "may become -1"), "error"),
        ],
        p("两个执行单元同时进入临界区", "Two workers enter the critical section"),
        p("共享记录没有访问顺序，结果取决于时机。", "The shared record has no access order."),
      ),
      scene(
        p("lock stock_9", "lock stock_9"),
        [
          item(p("请求 A", "Request A"), p("持有锁", "holds lock"), "active"),
          item(p("请求 B", "Request B"), p("等待释放", "waits for release"), "blocked"),
          item(p("锁范围", "lock scope"), p("只保护 stock_9", "protects stock_9 only"), "idle"),
        ],
        p("锁状态能显示持有者与等待者", "Lock state reveals owner and waiter"),
        p(
          "竞争者不能同时修改被保护的记录。",
          "Competitors cannot update the protected record together.",
        ),
      ),
      scene(
        p("释放锁", "Lock released"),
        [
          item(p("请求 A", "Request A"), p("扣减成功", "decrement succeeds"), "success"),
          item(p("请求 B", "Request B"), p("重新检查后失败", "rechecks and fails"), "blocked"),
          item(p("最终库存", "final stock"), p("0", "0"), "success"),
        ],
        p("并发测试得到一个成功、一个失败", "Concurrent test yields one success and one failure"),
        p(
          "锁保证访问顺序，但仍要处理超时与死锁。",
          "The lock orders access; timeout and deadlock still matter.",
        ),
      ),
    ],
  ),
  "race-condition": visual(
    "runtime",
    p("优惠券并发领取", "Concurrent coupon claim"),
    [
      p("偶发超领", "Occasional oversell"),
      p("记录时序", "Trace ordering"),
      p("并发复验", "Concurrent retest"),
    ],
    [
      scene(
        p("最后 1 张券", "Last coupon"),
        [
          item(p("请求 A", "Request A"), p("判断还有 1 张", "sees 1 left"), "active"),
          item(p("请求 B", "Request B"), p("也判断还有 1 张", "also sees 1 left"), "active"),
          item(
            p("发放结果", "claim result"),
            p("偶尔成功 2 次", "sometimes succeeds twice"),
            "error",
          ),
        ],
        p("相同输入在不同运行中结果不同", "Identical inputs differ across runs"),
        p("错误取决于两个请求谁先读、谁先写。", "The result depends on request timing."),
      ),
      scene(
        p("关联请求时序", "Correlated request timeline"),
        [
          item(p("A 读取", "A read"), p("10:00:00.101", "10:00:00.101"), "active"),
          item(p("B 读取", "B read"), p("10:00:00.102", "10:00:00.102"), "active"),
          item(p("两次写入", "two writes"), p("都基于旧值", "both use stale value"), "error"),
        ],
        p("日志与并发测试还原交错顺序", "Logs and concurrent tests reveal interleaving"),
        p("证据指向共享状态的先检查后修改。", "Evidence points to a check-then-update race."),
      ),
      scene(
        p("原子更新后", "After atomic update"),
        [
          item(p("成功请求", "winner"), p("1 个", "1"), "success"),
          item(p("失败请求", "loser"), p("1 个", "1"), "success"),
          item(p("剩余券", "remaining"), p("0", "0"), "success"),
        ],
        p("重复高并发运行并保留结果", "Repeat concurrent runs and retain results"),
        p(
          "修复后结果稳定；一次通过仍不能证明所有竞态都消失。",
          "Results stabilize, though one pass cannot prove every race is gone.",
        ),
      ),
    ],
  ),
} as const satisfies Record<string, VisualData>;
