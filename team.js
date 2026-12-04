/* Stowhive Office Team: shared group tables with requests, approvals and role permissions.
 * Needs the Supabase tables from team.sql and the online account (window.SHCloud, exposed by app.js).
 * Loaded after app.js. All UI text goes through T(); Chinese lives in ZH below. */
(() => {
  'use strict';

  const ZH = {
    'Office Team': '办公团队',
    'Hive': '蜂巢',
    'Hives': '蜂巢',
    'Group by': '分组',
    'Current users': '当前成员',
    'Search members...': '搜索成员...',
    'All roles': '所有角色',
    'Type': '类型',
    'User': '用户',
    'Action': '操作',
    'Cancel invite': '取消邀请',
    'No members match.': '没有符合的成员。',
    'Buy things: stock, quantity, urgency': '买东西：库存、数量、紧急程度',
    'Leave type, dates and reason': '假别、日期和原因',
    'Report a fault: where and how urgent': '报告故障：在哪里、多紧急',
    'Claims with amount and receipt': '金额和收据的报销',
    'Who does what, by when': '谁做什么、什么时候完成',
    'Rooms, car or equipment': '会议室、车辆或设备',
    'Pick a template to get started. You can change everything later.': '选一个模板开始，之后都可以修改。',
    'Or add cells one by one': '或者一个一个加巢室',
    'Quick add cells': '快速加巢室',
    'Add cells from a template': '从模板加巢室',
    'Procurement': '采购申请',
    'Leave application': '请假申请',
    'Repair / IT request': '报修 / IT 申请',
    'Expense claim': '报销申请',
    'Task / To-do': '任务 / 待办',
    'Meeting room / booking': '会议室 / 预约',
    'Blank table': '空白表格',
    'Start from': '从模板开始',
    'Templates': '模板',
    'e.g. Leave application': '例如：请假申请',
    'Title': '标题',
    'Details': '详情',
    'Due date': '截止日期',
    'Priority': '优先级',
    'Assignee': '负责人',
    'Link': '链接',
    'High': '高',
    'Medium': '中',
    'Low': '低',
    'Summary': '概览',
    'Calendar': '日历',
    'New': '新单', 'Due': '到期', 'New card': '当天新单', 'Nothing on this day.': '这天没有内容。',
    'Filter': '筛选',
    'Search board': '搜索看板',
    'Clear all': '全部清除',
    'None': '无',
    'Today': '今天',
    'Total cards': '卡片总数',
    'No cells to filter by.': '没有可筛选的巢室。',
    'Group the board into rows (swimlanes).': '把看板按行分组（泳道）。',
    'Add a Date cell in Setup to see cards on the calendar.': '请先在 Setup 里加一个日期巢室，才能在日历上显示卡片。',
    '{n} cards have no date.': '有 {n} 张卡片没有日期。',
    'Shared tables with approvals': '共享表格，带审批',
    'Refresh': '刷新',
    'Sign in to use the Office Team': '登录后才能使用办公团队',
    'Hives sync through your online account, so your colleagues see the same data.': '团队数据通过在线账号同步，同事看到的是同一份数据。',
    'Sign in': '登录',
    'Cloud sync is off': '云同步未开启',
    'The Office Team needs the online account. Check the Supabase settings in app.js.': '办公团队需要在线账号。请检查 app.js 里的 Supabase 设置。',
    'Loading...': '加载中...',
    'No hive yet': '还没有蜂巢',
    'Create a hive for your office, or ask a colleague to invite your email.': '为你的办公室建一个蜂巢，或让同事用你的邮箱邀请你。',
    'New hive': '新建蜂巢',
    'You are invited to {name}': '你被邀请加入「{name}」',
    'Accept': '接受',
    'Decline': '拒绝',
    'Owner': '所有者',
    'Manager': '管理员',
    'Member': '成员',
    'Viewer': '只读',
    'Custom': '自定义',
    'Data': '数据',
    'Requests': '申请',
    'Members': '成员',
    'Setup': '设置',
    'Add table': '添加表格',
    'New table': '新建表格',
    'Table name': '表格名称',
    'e.g. Procurement': '例如：采购',
    'No table yet': '还没有表格',
    'This table has no columns yet': '这个表格还没有列',
    'Set up columns': '设置列',
    'Ask the owner to set up the columns.': '请让所有者先设置列。',
    'Search this table...': '搜索这个表格...',
    'Add row': '添加一行',
    'New request': '新申请',
    'Edit row': '编辑',
    'Added by': '添加人',
    'Edit': '编辑',
    'Delete': '删除',
    'Remove': '移除',
    'Leave': '退出蜂巢',
    'No rows yet.': '还没有数据。',
    'Nothing matches your search.': '没有匹配的内容。',
    'No requests waiting.': '没有待审批的申请。',
    'You have no open requests.': '你没有进行中的申请。',
    'Pending': '待审批',
    'Cancel': '取消',
    'Comments': '留言',
    'Post': '发送',
    'edited': '已编辑',
    'Write a comment... type @ to mention': '写留言…输入 @ 可以提到某人',
    'Only the owner and approvers can comment.': '只有负责人和审批人可以留言。',
    'No comments yet.': '还没有留言。',
    'Comment posted': '留言已发送',
    'Delete this comment?': '删除这条留言？',
    'Comments need a new table. Run comments.sql in Supabase.': '留言功能需要新建数据表，请在 Supabase 里运行 comments.sql。',
    'To approve': '待我审批',
    'My pending': '我的待审批',
    'New this week': '本周新增',
    'Needs your attention': '需要你处理',
    'Waiting for your approval': '等你审批',
    'Nothing waiting for you': '目前没有需要你处理的事项',
    'Recent activity': '最近动态',
    'No activity yet': '还没有动态',
    'Last activity': '最近动态',
    'just now': '刚刚',
    '{n}m ago': '{n} 分钟前',
    '{n}h ago': '{n} 小时前',
    '{n}d ago': '{n} 天前',
    '{n} pending': '{n} 个待审批',
    'Rejected': '已驳回',
    'Approve': '批准',
    'Reject': '驳回',
    'Withdraw': '撤回',
    'Reject request': '驳回申请',
    'Reason (optional)': '原因（可选）',
    'Send': '确定',
    'Invite a colleague': '邀请同事',
    'Email': '邮箱',
    'Job title': '职位',
    'e.g. Purchasing officer': '例如：采购专员',
    'Role': '角色',
    'Invite': '邀请',
    'They join after signing in to Stowhive with this email.': '对方用这个邮箱登录 Stowhive 后就会加入。',
    'Invited': '已邀请',
    'Active': '已加入',
    'You': '你',
    'Edit member': '编辑成员',
    'Save': '保存',
    'View data': '查看数据',
    'See the shared table': '可以看到共享表格',
    'Submit rows': '提交数据',
    'Add rows, or send them for approval': '添加数据，或提交审批',
    'Edit own rows': '修改自己的数据',
    'Change rows they added': '只能改自己添加的行',
    'Edit all rows': '修改所有数据',
    'Change any row': '可以改任何一行',
    'Delete this row?': '删除这一行？',
    'Delete rows': '删除数据',
    'Remove rows from the table': '可以从表格里删除行',
    'Approve requests': '审批申请',
    'Approve or reject; their own rows skip review': '批准或驳回；自己添加的行无需审批',
    'Edit table setup': '修改表格设置',
    'Columns and tables': '列和表格',
    'Manage members': '管理成员',
    'Invite people, roles and permissions': '邀请、角色和权限',
    'Table': '表格',
    'Columns': '列',
    'Add column': '添加列',
    'Column name': '列名',
    'Required': '必填',
    'Options, separated by commas': '选项，用逗号隔开',
    'Long text': '长文字',
    'Amount (RM)': '金额（RM）',
    'Yes / No': '是 / 否',
    'Yes': '是',
    'Total': '合计',
    'Quick add': '快速添加',
    'Name': '名称',
    'Amount': '金额',
    'Category': '种类',
    'Quantity': '数量',
    'Urgency': '紧急程度',
    'Stock': '库存',
    'Urgent': '紧急',
    'Not urgent': '不紧急',
    'Text': '文字',
    'Number': '数字',
    'Date': '日期',
    'Choice': '选项',
    'Save setup': '保存设置',
    'Delete this table': '删除这个表格',
    'Hive name': '蜂巢名称',
    'Save name': '保存名称',
    'Delete this hive': '删除这个蜂巢',
    'Your title in this hive': '你在蜂巢里的职位',
    'Create hive': '创建蜂巢',
    'Create table': '创建表格',
    'This goes to an approver first. It joins the table once approved.': '会先交给审批人，批准后才进入表格。',
    'Close': '关闭',
    'Enter a valid email': '请输入有效的邮箱',
    'This person is already in the hive': '这个人已经在蜂巢里了',
    'Invite sent': '邀请已发送',
    'Fill in: {name}': '请填写：{name}',
    'Enter a number for: {name}': '请为「{name}」填写数字',
    'Saved': '已保存',
    'Added': '已添加',
    'Sent for approval': '已提交审批',
    'Approved': '已批准',
    'Deleted': '已删除',
    'Every column needs a name': '每一列都要有名称',
    'Give it a name first': '请先填写名称',
    'You joined the hive': '你已加入蜂巢',
    'Invite declined': '已拒绝邀请',
    'Member removed': '已移除成员',
    'You left the hive': '你已退出蜂巢',
    'Delete this table and all its rows?': '删除这个表格和里面所有数据？',
    'Delete this hive and everything in it?': '删除这个蜂巢和里面所有内容？',
    'Remove this person from the hive?': '把这个人移出蜂巢？',
    'Your name': '你的名字',
    'Enter your name': '请输入你的名字',
    'Display name': '显示名称',
    'Edit my name': '修改我的名字',
    'Join': '加入',
    'Colleagues will pick this name in the Requested By list.': '同事会在「申请人」里选到这个名字。',
    'Joined, but the name was not saved. Run team-name.sql in Supabase.': '已加入，但名字没保存成功。请在 Supabase 里运行 team-name.sql。',
    'Hive created, but the name was not saved. Run team-name.sql in Supabase.': '蜂巢已创建，但名字没保存成功。请在 Supabase 里运行 team-name.sql。',
    'Save and add another': '保存并继续添加',
    'Board': '看板',
    'List': '列表',
    'Work': '工作',
    'Group': '分组',
    'Move to': '移到',
    'Moved': '已移动',
    'No value': '未设置',
    '(untitled)': '（无标题）',
    'Tip: add a Choice column named Status to get a Jira-style board.': '提示：加一个名为 Status 的选项列，就能使用看板。',
    'Add cell': '添加巢室',
    'Edit cell': '编辑巢室',
    'Cells': '巢室',
    'Cell type': '巢室类型',
    'All': '全部',
    'Description': '说明',
    'Options': '选项',
    'Option': '选项',
    'Add option': '添加选项',
    'Rename column': '重命名列',
    'Rename': '重命名',
    'Move left': '左移',
    'Move right': '右移',
    'Move up': '上移',
    'Move down': '下移',
    'Actions': '操作',
    'Already exists': '已经存在',
    'A cell with this name already exists': '已有同名巢室',
    'Add at least one option': '至少加一个选项',
    'No cells match.': '没有符合的巢室。',
    'No cells yet. Add one, or use a quick add below.': '还没有巢室。可以添加，或用下面的快速添加。',
    'Delete this cell? Existing requests keep their data, but it will no longer show.': '删除这个巢室？已有申请的数据还在，只是不再显示。',
    'Delete this column? Its cards move to "No value".': '删除这一列？里面的卡片会移到“未设置”。',
    'Cells are the questions on each request. Add, rename or reorder them here.': '巢室就是每张申请单上的问题。可以在这里添加、改名或调整顺序。',
    'Search': '搜索',
    'No.': '编号',
    'Card number prefix': '编号前缀',
    'Saved, but the prefix was not saved. Run team-numbers.sql in Supabase.': '已保存，但前缀没存成功。请在 Supabase 里运行 team-numbers.sql。',
    'No cards yet': '还没有卡片',
    'Person (pick a name)': '人员（选名字）',
    'Requested By': '申请人',
    'Procurement form template': '采购申请表模板',
    'Team tables are not set up yet. Run team.sql in Supabase.': '团队的数据表还没建好。请在 Supabase 里运行 team.sql。'
  };
  /* Labels and options of the ready-made tables are saved in the database as typed; this lets them be shown in Chinese (display only, the saved value never changes) */
  const ZH_DATA = {
    'Product Name': '产品名称', 'Existing Stock Quantity': '现有库存数量', 'Monthly consume Quantity': '每月消耗数量', 'Purpose': '用途',
    'Order Quantity': '订购数量', 'Urgency': '紧急程度', 'Preferred Brand': '首选品牌', 'Requested By': '申请人', 'Other Required specs': '其他规格要求', 'Status': '状态',
    'Urgent (Arrive in few days)': '紧急（几天内到货）', 'Non-Urgent (Arrive within a month)': '不紧急（一个月内到货）', 'Non-Urgent': '不紧急', 'Not urgent': '不紧急',
    'To order': '待订购', 'Ordered': '已订购', 'Arrived': '已到货', 'Delivering': '配送中', 'Done': '已完成', 'Upcoming': '即将开始', 'On leave': '休假中',
    'New': '新建', 'In progress': '进行中', 'To do': '待办', 'To pay': '待付款', 'Paid': '已付款', 'Booked': '已预订',
    'Normal': '一般', 'Low': '低', 'High': '高', 'Medium': '中',
    'Employee': '员工', 'Leave type': '假期类型', 'Start date': '开始日期', 'End date': '结束日期', 'Days': '天数', 'Reason': '原因',
    'Annual': '年假', 'Sick': '病假', 'Unpaid': '无薪假', 'Emergency': '紧急假', 'Other': '其他',
    'Title': '标题', 'Category': '类别', 'Location': '地点', 'Priority': '优先级', 'Details': '详情',
    'IT': 'IT', 'Electrical': '电气', 'Plumbing': '水管', 'Air-con': '空调', 'Furniture': '家具',
    'Description': '说明', 'Amount': '金额', 'Expense date': '费用日期', 'Receipt link': '收据链接',
    'Travel': '差旅', 'Meals': '餐饮', 'Supplies': '办公用品', 'Transport': '交通',
    'Task': '任务', 'Assignee': '负责人', 'Due date': '截止日期',
    'Room / item': '房间 / 物品', 'Date': '日期', 'Time': '时间', 'Booked By': '预订人', 'Notes': '备注',
    'Meeting room A': '会议室 A', 'Meeting room B': '会议室 B', 'Company car': '公司车辆', 'Projector': '投影仪'
  };
  Object.keys(ZH_DATA).forEach(k => { if (!ZH[k]) ZH[k] = ZH_DATA[k]; });

  const T = (s, v) => {
    const zh = window.L && window.L.lang === 'zh' ? ZH[s] : '';
    if (zh) return v ? zh.replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m)) : zh;
    return window.L ? window.L.t(s, v) : s;
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const D = s => (typeof s === 'string' && s ? T(s) : s);
  const $ = (s, r) => (r || document).querySelector(s);

  /* ---------------- permissions ---------------- */
  const PERMS = [
    ['view', 'View data', 'See the shared table'],
    ['add', 'Submit rows', 'Add rows, or send them for approval'],
    ['edit_own', 'Edit own rows', 'Change rows they added'],
    ['edit_all', 'Edit all rows', 'Change any row'],
    ['delete', 'Delete rows', 'Remove rows from the table'],
    ['approve', 'Approve requests', 'Approve or reject; their own rows skip review'],
    ['columns', 'Edit table setup', 'Columns and tables'],
    ['members', 'Manage members', 'Invite people, roles and permissions']
  ];
  const ALL = PERMS.map(p => p[0]);
  const PRESETS = {
    owner: ALL,
    manager: ['view', 'add', 'edit_all', 'delete', 'approve'],
    member: ['view', 'add', 'edit_own'],
    viewer: ['view']
  };
  const ROLE_LABEL = { owner: 'Owner', manager: 'Manager', member: 'Member', viewer: 'Viewer', custom: 'Custom' };
  const permObj = list => { const o = {}; ALL.forEach(k => { o[k] = list.includes(k); }); return o; };
  const roleOf = perms => {
    for (const r of ['manager', 'member', 'viewer']) {
      const p = permObj(PRESETS[r]);
      if (ALL.every(k => !!(perms || {})[k] === p[k])) return r;
    }
    return 'custom';
  };
  const TYPES = [['text', 'Text'], ['longtext', 'Long text'], ['number', 'Number'], ['money', 'Amount (RM)'], ['date', 'Date'], ['select', 'Choice'], ['checkbox', 'Yes / No'], ['url', 'Link'], ['person', 'Person (pick a name)']];
  const PRESET_COLS = [
    { k: 'Title', type: 'text', required: true },
    { k: 'Details', type: 'longtext' },
    { k: 'Due date', type: 'date' },
    { k: 'Priority', type: 'select', options: ['High', 'Medium', 'Low'] },
    { k: 'Assignee', type: 'person' },
    { k: 'Requested By', type: 'person', required: true },
    { k: 'Date', type: 'date' },
    { k: 'Amount', type: 'money' },
    { k: 'Quantity', type: 'number' },
    { k: 'Category', type: 'select' },
    { k: 'Link', type: 'url' },
    { k: 'Name', type: 'text' },
    { k: 'Urgency', type: 'select', options: ['Urgent', 'Not urgent'] },
    { k: 'Stock', type: 'number' }
  ];
  /* One-click copy of the old Google Form (labels kept in English as in the form) */
  const FORM_TEMPLATE = [
    { label: 'Product Name', type: 'text', required: true },
    { label: 'Existing Stock Quantity', type: 'number', required: true },
    { label: 'Monthly consume Quantity', type: 'text', required: true },
    { label: 'Purpose', type: 'text', required: true },
    { label: 'Order Quantity', type: 'number', required: true },
    { label: 'Urgency', type: 'select', required: true, options: ['Urgent (Arrive in few days)', 'Non-Urgent (Arrive within a month)'] },
    { label: 'Preferred Brand', type: 'text' },
    { label: 'Requested By', type: 'person', required: true },
    { label: 'Other Required specs', type: 'longtext' },
    { label: 'Status', type: 'select', options: ['To order', 'Ordered', 'Arrived', 'Done'] }
  ];
  /* Ready-made tables for common office jobs. Each gets its fields plus a Jira-style Status column. */
  const TEMPLATES = [
    { id: 'procurement', name: 'Procurement', status: ['To order', 'Delivering', 'Done'], fields: FORM_TEMPLATE.filter(f => f.label !== 'Status') },
    { id: 'leave', name: 'Leave application', status: ['Upcoming', 'On leave', 'Done'], fields: [
      { label: 'Employee', type: 'person', required: true },
      { label: 'Leave type', type: 'select', required: true, options: ['Annual', 'Sick', 'Unpaid', 'Emergency', 'Other'] },
      { label: 'Start date', type: 'date', required: true },
      { label: 'End date', type: 'date', required: true },
      { label: 'Days', type: 'number' },
      { label: 'Reason', type: 'longtext' }
    ] },
    { id: 'repair', name: 'Repair / IT request', status: ['New', 'In progress', 'Done'], fields: [
      { label: 'Title', type: 'text', required: true },
      { label: 'Category', type: 'select', options: ['IT', 'Electrical', 'Plumbing', 'Air-con', 'Furniture', 'Other'] },
      { label: 'Location', type: 'text' },
      { label: 'Priority', type: 'select', required: true, options: ['Urgent', 'Normal', 'Low'] },
      { label: 'Requested By', type: 'person', required: true },
      { label: 'Details', type: 'longtext' }
    ] },
    { id: 'expense', name: 'Expense claim', status: ['To pay', 'Paid'], fields: [
      { label: 'Description', type: 'text', required: true },
      { label: 'Amount', type: 'money', required: true },
      { label: 'Expense date', type: 'date' },
      { label: 'Category', type: 'select', options: ['Travel', 'Meals', 'Supplies', 'Transport', 'Other'] },
      { label: 'Requested By', type: 'person', required: true },
      { label: 'Receipt link', type: 'url' }
    ] },
    { id: 'task', name: 'Task / To-do', status: ['To do', 'In progress', 'Done'], fields: [
      { label: 'Task', type: 'text', required: true },
      { label: 'Details', type: 'longtext' },
      { label: 'Assignee', type: 'person' },
      { label: 'Due date', type: 'date' },
      { label: 'Priority', type: 'select', options: ['High', 'Medium', 'Low'] }
    ] },
    { id: 'booking', name: 'Meeting room / booking', status: ['Booked', 'Done'], fields: [
      { label: 'Title', type: 'text', required: true },
      { label: 'Room / item', type: 'select', required: true, options: ['Meeting room A', 'Meeting room B', 'Company car', 'Projector'] },
      { label: 'Date', type: 'date', required: true },
      { label: 'Time', type: 'text' },
      { label: 'Booked By', type: 'person', required: true },
      { label: 'Notes', type: 'longtext' }
    ] }
  ];
  const buildCols = tpl => {
    const cols = tpl.fields.map(p => ({ id: newId(), label: p.label, type: p.type, required: !!p.required, options: p.options || [] }));
    cols.push({ id: newId(), label: 'Status', type: 'select', required: false, options: tpl.status.slice() });
    return cols;
  };

  /* ---------------- state ---------------- */
  const S = {
    uid: null, tab: 'data', gid: null, tid: null, q: '', view: 'board', gb: null, pf: [], flt: {}, sw: '', cal: null, day: null, all: null, etbl: false, egrp: false, preset: null, mq: '', mrf: '', mtab: 'current', fq: '', ft: '', tprefix: '',
    cm: { list: [], loaded: false, missing: false, sig: '' }, cmEdit: null, cmPick: {},
    groups: [], mine: [], members: [], invites: [], tables: [], rows: [],
    cols: [], tname: '', colsFor: null, loading: false, loaded: 0, err: ''
  };
  let dragId = null;
  const resetState = () => Object.assign(S, { cm: { list: [], loaded: false, missing: false, sig: '' }, cmEdit: null, cmPick: {}, gid: null, tid: null, mq: '', mrf: '', mtab: 'current', groups: [], mine: [], members: [], invites: [], tables: [], rows: [], colsFor: null, loaded: 0, err: '', q: '', tab: 'data', pf: [], flt: {}, sw: '', cal: null, day: null, all: null });

  const cl = () => window.SHCloud && window.SHCloud.client;
  const me = () => (window.SHCloud && window.SHCloud.user) || (S.pre ? { id: S.pre.uid, email: S.pre.email } : null);
  /* ----- Instant start: keep the last loaded hive data on this device and paint it first, then refresh quietly ----- */
  const CK = 'stowhive.team.cache';
  function saveCache(u) {
    try { localStorage.setItem(CK, JSON.stringify({ uid: u.id, email: u.email || '', t: Date.now(), gid: S.gid, tid: S.tid, groups: S.groups, members: S.members, tables: S.tables, rows: S.rows.slice(0, 300) })); }
    catch (e) { try { localStorage.removeItem(CK); } catch (e2) { /* ignore */ } }
  }
  function hydrate() {
    try {
      const c = JSON.parse(localStorage.getItem(CK) || 'null');
      if (!c || !c.uid || !Array.isArray(c.groups) || !c.groups.length) return;
      Object.assign(S, { uid: c.uid, pre: { uid: c.uid, email: c.email }, groups: c.groups, members: c.members || [], tables: c.tables || [], rows: c.rows || [], gid: c.gid, tid: c.tid, loaded: c.t || 1 });
      const email = String(c.email || '').toLowerCase();
      S.invites = S.members.filter(m => m.status === 'invited' && String(m.email || '').toLowerCase() === email);
      S.mine = S.groups.filter(g => g.owner_id === c.uid || S.members.some(m => m.group_id === g.id && m.user_id === c.uid && m.status === 'active'));
      render();
    } catch (e) { S.pre = null; }
  }
  const grp = () => S.groups.find(x => x.id === S.gid);
  const table = () => S.tables.find(x => x.id === S.tid);
  const isOwner = () => { const g = grp(), u = me(); return !!(g && u && g.owner_id === u.id); };
  const myRow = () => { const u = me(); return u ? S.members.find(m => m.group_id === S.gid && m.user_id === u.id) : null; };
  const can = k => isOwner() || !!(((myRow() || {}).perms) || {})[k];
  const canEditRow = r => { const u = me(); return can('edit_all') || (can('edit_own') && u && r.submitted_by === u.id); };

  async function q(p) { const { data, error } = await p; if (error) throw error; return data; }
  const errMsg = e => {
    const m = (e && (e.message || e.details)) || String(e);
    return /does not exist|schema cache|relation/i.test(m) ? T('Team tables are not set up yet. Run team.sql in Supabase.') : m;
  };

  /* ---------------- small UI helpers ---------------- */
  let toastT = null;
  function toast(m, ms) {
    const el = $('#toast'); if (!el) return;
    el.textContent = m; el.classList.remove('has-action'); el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), ms || 2400);
  }
  function sheet(title, body) {
    $('#modal-root').innerHTML = `<div class="modal-backdrop" data-action="backdrop"><div class="sheet" role="dialog" aria-modal="true"><div class="sheet-head"><h2>${esc(T(title))}</h2><button type="button" class="icon-btn" data-action="close-modal" aria-label="${esc(T('Close'))}">&times;</button></div><div class="sheet-body">${body}</div></div></div>`;
    document.body.classList.add('modal-open');
    const f = $('#modal-root input:not([type=checkbox]), #modal-root select'); if (f) f.focus();
  }
  function closeSheet() { $('#modal-root').innerHTML = ''; document.body.classList.remove('modal-open'); }
  const btn = (act, label, cls, attrs) => `<button type="button" class="btn ${cls || ''}" data-tm="${act}" ${attrs || ''}>${esc(T(label))}</button>`;
  const nameBtn = (act, name, on, id, cls) => `<button type="button" class="btn small ${on ? '' : 'ghost'} ${cls || ''}" data-tm="${act}" data-id="${esc(id)}">${esc(name)}</button>`;
  const empty = (msg, extra) => `<div class="empty"><p>${esc(msg)}</p>${extra || ''}</div>`;
  const LOC = () => (window.L && window.L.lang === 'zh' ? 'zh-CN' : 'en-GB');
  const fmtDate = s => { const d = new Date(String(s).length === 10 ? s + 'T00:00:00' : s); return isNaN(d) ? s : d.toLocaleDateString(LOC()); };
  const fmtNum = (c, n) => (c.type === 'money'
    ? 'RM ' + n.toLocaleString(LOC(), { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : n.toLocaleString(LOC(), { maximumFractionDigits: 4 }));
  const cellVal = (c, v) => {
    if (v == null || v === '') return '';
    if (c.type === 'date') return fmtDate(v);
    if (c.type === 'checkbox') return T('Yes');
    if (c.type === 'select') return D(v);
    if ((c.type === 'money' || c.type === 'number') && isFinite(Number(v))) return fmtNum(c, Number(v));
    return v;
  };
  const cellHtml = (c, v) => (c.type === 'url' && /^https?:\/\//i.test(String(v || ''))
    ? `<a href="${esc(v)}" target="_blank" rel="noopener noreferrer">${esc(v)}</a>` : esc(cellVal(c, v)));
  const isNum = c => c.type === 'money' || c.type === 'number';
  const shortName = e => (e ? String(e).split('@')[0] : '-');
  const isPick = c => c.type === 'select' || c.type === 'person';
  const nameOf = m => (m.display_name && m.display_name.trim()) || shortName(m.email);
  const myName = () => { const m = myRow(), u = me(); return m ? nameOf(m) : (u ? shortName(u.email) : ''); };
  const subName = r => { const m = S.members.find(x => x.group_id === S.gid && x.user_id === r.submitted_by); return m ? nameOf(m) : shortName(r.submitted_email); };
  async function setMyName(gid, nm) { await q(cl().rpc('sh_team_set_name', { gid: String(gid), nm })); }
  function peopleOpts(keep) {
    const list = S.members.filter(m => m.group_id === S.gid && m.status === 'active').map(nameOf);
    if (keep && !list.includes(keep)) list.push(keep);
    return [...new Set(list)];
  }
  const newId = () => 'c' + Math.random().toString(36).slice(2, 8);
  const rd = (r, c) => (r.data || {})[c.id];
  const whoOf = r => { const t = table(), pc = ((t && t.columns) || []).find(c => c.type === 'person'), v = pc ? rd(r, pc) : ''; return v || subName(r); };
  /* Card numbers like NE-12: the number (seq) comes from the database, the prefix from the table */
  const prefixOf = t => {
    const p = String((t && t.prefix) || '').trim().toUpperCase(); if (p) return p;
    const w = String((t && t.name) || '').match(/[A-Za-z0-9]+/g) || [];
    return !w.length ? 'REQ' : w.length > 1 ? w.map(x => x[0]).join('').slice(0, 4).toUpperCase() : w[0].slice(0, 3).toUpperCase();
  };
  const keyOf = r => (r.seq != null ? prefixOf(table()) + '-' + r.seq : '');
  const hasKeys = () => S.rows.some(r => r.seq != null);

  async function run(fn) {
    try { await fn(); } catch (e) { toast(errMsg(e), 5000); }
    render();
  }

  /* ---------------- loading ---------------- */
  async function loadAll() {
    const c = cl(), u = me(); if (!c || !u) return;
    /* Background refresh (data already shown): do not redraw first, so the page-switch animation is not interrupted */
    const quiet = !!S.groups.length && !!S.loaded;
    const before = quiet ? JSON.stringify([S.groups, S.members, S.tables, S.rows]) : '';
    if (!quiet) { S.loading = true; S.err = ''; render(); }
    const pre = {};
    if (S.gid && S.tid) {
      pre.gid = S.gid; pre.tid = S.tid;
      pre.tables = q(c.from('sh_team_tables').select('*').eq('group_id', S.gid).order('created_at'));
      pre.rows = rowsQ(S.tid);
      pre.tables.catch(() => {}); pre.rows.catch(() => {});
    }
    try {
      const [groups, members] = await Promise.all([
        q(c.from('sh_team_groups').select('*').order('created_at')),
        q(c.from('sh_team_members').select('*').order('created_at'))
      ]);
      S.groups = groups; S.members = members; staleAll();
      const email = String(u.email || '').toLowerCase();
      S.invites = members.filter(m => m.status === 'invited' && String(m.email || '').toLowerCase() === email);
      S.mine = groups.filter(g => g.owner_id === u.id || members.some(m => m.group_id === g.id && m.user_id === u.id && m.status === 'active'));
      if (!S.mine.some(g => g.id === S.gid)) { S.gid = S.mine[0] ? S.mine[0].id : null; S.tid = null; }
      await loadGroup(pre);
    } catch (e) { S.err = errMsg(e); }
    S.loading = false; S.loaded = Date.now();
    if (!S.err) { saveCache(u); loadComments(); }
    if (!quiet || before !== JSON.stringify([S.groups, S.members, S.tables, S.rows]) || S.err) render();
  }
  async function loadGroup(pre) {
    const c = cl(); S.colsFor = null;
    if (!S.gid) { S.tables = []; S.rows = []; S.tid = null; return; }
    const hit = pre && pre.gid === S.gid && pre.tables;
    S.tables = hit ? await pre.tables : await q(c.from('sh_team_tables').select('*').eq('group_id', S.gid).order('created_at'));
    S.tables.forEach(t => { const cs = t.columns || []; if (cs.length && !cs.some(isStatus)) t.columns = [...cs, { id: '_status', label: 'Status', type: 'select', options: ['To do', 'In progress', 'Done'] }]; }); /* every table gets a Jira-style Status column automatically */
    if (!S.tables.some(t => t.id === S.tid)) S.tid = S.tables[0] ? S.tables[0].id : null;
    if (hit && pre.tid === S.tid && pre.rows) S.rows = await pre.rows; else await loadRows();
  }
  const rowsQ = tid => q(cl().from('sh_team_rows').select('*').eq('table_id', tid).order('created_at', { ascending: false }).limit(1000));
  async function loadRows() {
    staleAll(); /* calendar data is refreshed quietly in the background; old data stays visible meanwhile */
    S.rows = S.tid ? await rowsQ(S.tid) : [];
  }

  /* Sidebar list of spaces (desktop), like Jira's Spaces */
  /* Each hive gets its own clearly different colour (sidebar and calendar match) */
  /* Golden-angle hues: neighbouring hives look clearly different and colours do not run out after a handful */
  const teamColor = g => `hsl(${Math.round((175 + Math.max(0, S.mine.findIndex(x => x.id === g.id)) * 137.508) % 360)} 65% 40%)`;
  function renderNav() {
    const el = $('#nav-spaces'); if (!el) return;
    if (!me()) { el.innerHTML = ''; return; }
    const on = document.body.dataset.tab === 'team';
    el.innerHTML = `<div class="ns-label">${esc(T('Hives'))}</div>`
      + S.mine.map(g => `<button type="button" class="ns-item ${on && !S.pick && g.id === S.gid ? 'on' : ''}" data-ns="${esc(g.id)}"><span class="ns-av" style="background:${teamColor(g)}">${esc(String(g.name).trim().charAt(0).toUpperCase() || '?')}</span><span class="ns-n">${esc(g.name)}</span></button>`).join('')
      + `<button type="button" class="ns-item ns-add" data-ns="__new">+ ${esc(T('New hive'))}</button>`;
  }

  /* ---------------- rendering ---------------- */
  function render() {
    const root = $('#team'); if (!root) return;
    const swap = S.swap; S.swap = false; /* hive / table switch: play a short slide-in */
    const tt = $('#tm-top-title'); if (tt) tt.textContent = T('Office Team');
    root.innerHTML = `<div class="panel tm-panel${swap ? ' tm-swap' : ''}">${html()}</div>`; renderNav(); updateNavDots();
  }

  function html() {
    const head = `<div class="tm-title-row"><h3>${esc(T('Office Team'))}</h3>${me() ? btn('refresh', 'Refresh', 'small ghost') : ''}</div>`;
    if (!S.pre && (!window.SHCloud || !window.SHCloud.enabled())) {
      return head + empty(T('Cloud sync is off'), `<p class="muted">${esc(T('The Office Team needs the online account. Check the Supabase settings in app.js.'))}</p>`);
    }
    if (!me()) {
      return head + empty(T('Sign in to use the Office Team'), `<p class="muted">${esc(T('Hives sync through your online account, so your colleagues see the same data.'))}</p>${btn('signin', 'Sign in', '')}`);
    }
    let out = S.mine.length ? `<div class="tm-crumb">${S.pick ? '<span></span>' : `<button type="button" class="tm-crumb-link" data-tm="pick-open">&lsaquo; ${esc(T('All hives'))}</button>`}<div class="tm-top-actions">${btn('refresh', 'Refresh', 'small ghost')}</div></div>` : head;
    if (S.err) out += `<div class="empty"><p>${esc(S.err)}</p></div>`;
    out += S.invites.map(inviteBanner).join('');
    if (S.loading && !S.groups.length) return out + empty(T('Loading...'));
    if (!S.mine.length) return out + empty(T('No hive yet'), `<p class="muted">${esc(T('Create a hive for your office, or ask a colleague to invite your email.'))}</p>${btn('gnew', 'New hive', '')}`);

    if (S.pick) return out + pickHtml();
    const role = isOwner() ? 'owner' : roleOf((myRow() || {}).perms);
    const pend = S.rows.filter(r => r.status === 'pending').length;
    /* The Requests tab only appears when there is something to review (pending or rejected rows) */
    const tabs = [['data', T('Data')]];
    if (S.rows.some(r => r.status !== 'approved')) tabs.push(['requests', T('Requests') + (pend ? ` (${pend})` : '')]);
    tabs.push(['members', T('Members')]);
    if (can('columns')) tabs.push(['setup', T('Setup')]);
    if (!tabs.some(t => t[0] === S.tab)) S.tab = 'data';
    /* Jira-style header: one line with the space name, role and the section tabs */
    out += `<div class="tm-chips tm-spacehead">${S.mine.map(x => nameBtn('gsel', x.name, x.id === S.gid, x.id, 'tm-sc')).join('')}<b class="tm-curspace">${esc((grp() || {}).name || '')}</b><span class="tm-st">${esc(T(ROLE_LABEL[role]))}</span>${isOwner() ? btn('grp-edit', 'Edit', 'small ghost') : ''}<div class="subtabs tm-stabs">${tabs.map(t => `<button type="button" class="subtab ${S.tab === t[0] ? 'active' : ''}" data-tm="stab" data-k="${t[0]}">${esc(t[1])}</button>`).join('')}</div></div>`;
    if (S.tables.length > 1) out += `<div class="tm-chips">${S.tables.map(t => nameBtn('tsel', t.name, t.id === S.tid, t.id)).join('')}</div>`;
    out += S.tab === 'data' ? dataHtml() : S.tab === 'requests' ? reqHtml() : S.tab === 'members' ? membersHtml() : setupHtml();
    const tb = table();
    if (can('add') && tb && (tb.columns || []).length && (S.tab === 'data' || S.tab === 'requests')) out += `<button type="button" class="btn tm-fab" data-tm="row-new">+ ${esc(T(can('approve') ? 'Add row' : 'New request'))}</button>`;
    return out;
  }

  /* ---------------- Card comments with @mentions ----------------
     Table: sh_team_comments (see comments.sql). Body text stores a mention as @[user-id], so renames never break it.
     Only the owner and people with the Approve permission can write; everyone who can view the hive can read. */
  const UUID = '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}';
  const cmFor = rid => S.cm.list.filter(c => c.row_id === rid);
  const cmSeenKey = () => 'stowhive.team.seen.' + ((me() || {}).id || '');
  const cmSeen = () => { try { return new Set(JSON.parse(localStorage.getItem(cmSeenKey()) || '[]')); } catch (e) { return new Set(); } };
  function cmMarkSeen(ids) {
    if (!ids.length) return;
    const s = cmSeen(); ids.forEach(i => s.add(i));
    try { localStorage.setItem(cmSeenKey(), JSON.stringify([...s].slice(-800))); } catch (e) { /* ignore */ }
  }
  function cmUnread() {
    const u = me(); if (!u) return [];
    const seen = cmSeen();
    return S.cm.list.filter(c => c.author_id !== u.id && (c.mentions || []).includes(u.id) && !seen.has(c.id));
  }
  const cmUnreadFor = rid => cmUnread().filter(c => c.row_id === rid);
  const cmMembers = gid => S.members.filter(m => m.group_id === gid && m.status === 'active' && m.user_id);
  const cmNameOf = (gid, uid) => { const m = S.members.find(x => x.group_id === gid && x.user_id === uid); return m ? nameOf(m) : '?'; };
  const cmAuthor = c => { const m = S.members.find(x => x.group_id === c.group_id && x.user_id === c.author_id); return m ? nameOf(m) : (c.author_name || '?'); };
  const cmPlain = c => String(c.body || '').replace(new RegExp('@\\[(' + UUID + ')\\]', 'g'), (m, id) => '@' + cmNameOf(c.group_id, id));
  const cmBodyHtml = c => esc(c.body).replace(new RegExp('@\\[(' + UUID + ')\\]', 'g'), (m, id) => `<span class="tm-men${me() && id === me().id ? ' me' : ''}">@${esc(cmNameOf(c.group_id, id))}</span>`).replace(/\n/g, '<br>');
  const canComment = gid => { const g = S.groups.find(x => x.id === gid); return !!g && canApproveIn(g); };
  const bubbleIc = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
  const cmBadge = rid => {
    const n = cmFor(rid).length, at = cmUnreadFor(rid).length;
    return (n ? ` <span class="tm-cmn">${bubbleIc}${n}</span>` : '') + (at ? ` <span class="tm-atme">@${esc(T('You'))}</span>` : '');
  };
  function updateNavDots() {
    const n = cmUnread().length;
    document.querySelectorAll('.nav-btn[data-tab="team"], .nav-btn.nav-more').forEach(b => {
      const ico = b.querySelector('.nav-ico') || b; let d = ico.querySelector(':scope > .nav-dot');
      if (n && !d) { d = document.createElement('i'); d.className = 'nav-dot'; d.setAttribute('aria-hidden', 'true'); ico.appendChild(d); }
      else if (!n && d) d.remove();
    });
  }
  function cmChanged() { updateNavDots(); if (document.body.dataset.tab === 'team') render(); }
  async function loadComments() {
    const c = cl(), u = me(); if (!c || !u) return;
    const before = S.cm.sig || '', ids = S.mine.map(g => g.id);
    try {
      S.cm.list = ids.length ? await q(c.from('sh_team_comments').select('*').in('group_id', ids).order('created_at').limit(3000)) : [];
      S.cm.missing = false;
    } catch (e) { S.cm.list = []; S.cm.missing = /does not exist|schema cache|relation/i.test((e && e.message) || ''); }
    S.cm.loaded = true;
    S.cm.sig = S.cm.list.length + ':' + S.cm.list.map(x => x.id + (x.edited_at || '')).join(',').length + ':' + (S.cm.list.length ? S.cm.list[S.cm.list.length - 1].id : '');
    if (S.cm.sig !== before) cmChanged(); else updateNavDots();
  }
  /* The text box shows @Name; before saving each picked name turns into @[user-id] */
  function cmEncode(text) {
    const pick = S.cmPick || {}; let out = text;
    Object.keys(pick).sort((a, b) => b.length - a.length).forEach(nm => {
      out = out.replace(new RegExp('@' + nm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}\\p{N}_])', 'gu'), '@[' + pick[nm] + ']');
    });
    const ids = [...new Set([...out.matchAll(new RegExp('@\\[(' + UUID + ')\\]', 'g'))].map(x => x[1]))];
    return { body: out.trim(), mentions: ids };
  }
  function cmItem(c) {
    const u = me(), mine = u && c.author_id === u.id, name = cmAuthor(c);
    if (S.cmEdit === c.id) {
      return `<div class="tm-cmi"><span class="tm-av" style="background:${avColor(name)}">${esc(name.charAt(0).toUpperCase() || '?')}</span><div class="tm-cmb"><textarea id="tm-cmtext" class="tm-cmta" rows="3" maxlength="2000" data-tm-in="cmtext">${esc(cmPlain(c))}</textarea><div id="tm-mmenu" class="tm-mmenu"></div><div class="tm-cmact">${btn('cm-save', 'Save', 'small', `data-id="${esc(c.id)}"`)}${btn('cm-cancel', 'Cancel', 'small ghost')}</div></div></div>`;
    }
    return `<div class="tm-cmi"><span class="tm-av" style="background:${avColor(name)}" title="${esc(name)}">${esc(name.charAt(0).toUpperCase() || '?')}</span><div class="tm-cmb"><div class="tm-cmh"><b>${esc(name)}</b><small>${esc(ago(c.created_at))}${c.edited_at ? ' &middot; ' + esc(T('edited')) : ''}</small></div><div class="tm-cmt">${cmBodyHtml(c)}</div>${mine ? `<div class="tm-cmact"><button type="button" class="tm-lnk" data-tm="cm-edit" data-id="${esc(c.id)}">${esc(T('Edit'))}</button><button type="button" class="tm-lnk bad" data-tm="cm-del" data-id="${esc(c.id)}">${esc(T('Delete'))}</button></div>` : ''}</div></div>`;
  }
  function cmSection(r) {
    const list = cmFor(r.id), gid = r.group_id;
    let body;
    if (S.cm.missing) body = `<p class="tm-dempty">${esc(T('Comments need a new table. Run comments.sql in Supabase.'))}</p>`;
    else {
      const composer = S.cmEdit ? '' : canComment(gid)
        ? `<div class="tm-cmnew"><textarea id="tm-cmtext" class="tm-cmta" rows="2" maxlength="2000" data-tm-in="cmtext" placeholder="${esc(T('Write a comment... type @ to mention'))}"></textarea><div id="tm-mmenu" class="tm-mmenu"></div><div class="tm-cmact">${btn('cm-post', 'Post', 'small')}</div></div>`
        : `<p class="tm-cmnote">${esc(T('Only the owner and approvers can comment.'))}</p>`;
      body = (list.length ? `<div class="tm-cmlist">${list.map(cmItem).join('')}</div>` : (canComment(gid) ? '' : `<p class="tm-cmnote">${esc(T('No comments yet.'))}</p>`)) + composer;
    }
    return `<div class="tm-cm" id="tm-cm" data-row="${esc(r.id)}" data-gid="${esc(gid)}"><h4>${esc(T('Comments'))}${list.length ? ` <em>${list.length}</em>` : ''}</h4>${body}</div>`;
  }
  function cmRefresh() {
    const box = $('#tm-cm'); if (!box) return;
    const r = S.rows.find(x => x.id === box.dataset.row); if (r) box.outerHTML = cmSection(r);
  }
  function cmMenu(ta) {
    const box = $('#tm-mmenu'), host = ta.closest('#tm-cm'); if (!box || !host) return;
    const m = ta.value.slice(0, ta.selectionStart).match(/(^|\s)@([^\s@]*)$/);
    if (!m) { box.innerHTML = ''; return; }
    const k = m[2].toLowerCase();
    box.innerHTML = cmMembers(host.dataset.gid).filter(x => !k || nameOf(x).toLowerCase().includes(k)).slice(0, 6)
      .map(x => `<button type="button" class="tm-mopt" data-tm="cm-pick" data-uid="${esc(x.user_id)}" data-name="${esc(nameOf(x))}"><i class="tm-mav">${esc(nameOf(x).charAt(0).toUpperCase() || '?')}</i>${esc(nameOf(x))}</button>`).join('');
  }

  /* ---------------- All-hives dashboard: numbers, things waiting for you, hive cards, recent activity ---------------- */
  const ago = t => {
    const ms = new Date(t).getTime(); if (isNaN(ms)) return '';
    const m = Math.max(0, Math.round((Date.now() - ms) / 60000));
    if (m < 1) return T('just now'); if (m < 60) return T('{n}m ago', { n: m });
    const h = Math.round(m / 60); if (h < 24) return T('{n}h ago', { n: h });
    const d = Math.round(h / 24); return d < 30 ? T('{n}d ago', { n: d }) : fmtDate(new Date(ms).toISOString());
  };
  const canApproveIn = g => { const u = me(); return !!u && (g.owner_id === u.id || S.members.some(m => m.group_id === g.id && m.user_id === u.id && m.status === 'active' && (m.perms || {}).approve)); };
  /* Everything below comes from S.all (the same data the calendar uses); null until it has loaded */
  function dashData() {
    const a = S.all, u = me();
    if (!u || !a || !a.tables) return null;
    const tables = new Map(a.tables.map(t => [t.id, t]));
    const groups = new Map(S.mine.filter(canViewGroup).map(g => [g.id, g]));
    const items = [];
    (a.rows || []).forEach(r => {
      const t = tables.get(r.table_id), g = t && groups.get(t.group_id); if (!g) return;
      const cols = t.columns || [], tcol = cols.find(c => c.type === 'text') || cols[0];
      const m = S.members.find(x => x.group_id === g.id && x.user_id === r.submitted_by);
      items.push({ r, t, g, title: (tcol && cellVal(tcol, rd(r, tcol))) || T('(untitled)'), key: r.seq != null ? prefixOf(t) + '-' + r.seq : '', who: m ? nameOf(m) : shortName(r.submitted_email), mine: r.submitted_by === u.id, ts: new Date(r.created_at).getTime() || 0 });
    });
    items.sort((x, y) => y.ts - x.ts);
    return { items };
  }
  const dashChip = st => `<span class="tm-dchip ${st === 'approved' ? 'ok' : st === 'rejected' ? 'rej' : 'pend'}">${esc(T(st === 'approved' ? 'Approved' : st === 'rejected' ? 'Rejected' : 'Pending'))}</span>`;
  const dashRow = (i, extra) => `<button type="button" class="tm-ev tm-dr" data-tm="cal-open" data-id="${esc(i.r.id)}"><i class="tm-tdot" style="background:${teamColor(i.g)}"></i><span class="tm-evtx"><b>${i.key ? `<span class="tm-key">${esc(i.key)}</span> ` : ''}${esc(i.title)}</b><small>${esc(i.g.name)} &middot; ${esc(i.who)} &middot; ${esc(ago(i.ts))}</small>${extra || ''}</span>${dashChip(i.r.status)}</button>`;
  function dashTop() {
    const d = dashData();
    const box = (n, label, cls) => `<div class="tm-dstat ${cls || ''}"><b>${n}</b><span>${esc(T(label))}</span></div>`;
    const week = Date.now() - 7 * 864e5;
    const todo = d ? d.items.filter(i => i.r.status === 'pending' && canApproveIn(i.g)) : [];
    const bad = d ? d.items.filter(i => i.mine && i.r.status === 'rejected') : [];
    const ment = d ? cmUnread().map(c => { const i = d.items.find(x => x.r.id === c.row_id); return i ? { i, c } : null; }).filter(Boolean).reverse() : [];
    const stats = `<div class="tm-dstats">${box(S.mine.length, 'Hives')}${box(d ? todo.length : '-', 'To approve', todo.length ? 'warn' : '')}${box(d ? d.items.filter(i => i.mine && i.r.status === 'pending').length : '-', 'My pending')}${box(d ? d.items.filter(i => i.ts > week && i.r.status !== 'rejected').length : '-', 'New this week')}</div>`;
    let need = '';
    if (d) {
      const rows = [...ment.map(({ i, c }) => dashRow(i, `<small class="tm-dnote at">@${esc(T('You'))} &middot; ${esc(cmAuthor(c))}: ${esc(cmPlain(c).slice(0, 90))}</small>`)), ...todo.map(i => dashRow(i, `<small class="tm-dnote">${esc(T('Waiting for your approval'))}</small>`)), ...bad.map(i => dashRow(i, i.r.review_note ? `<small class="tm-dnote bad">${esc(i.r.review_note)}</small>` : ''))].slice(0, 8);
      need = `<section class="tm-dsec"><h4>${esc(T('Needs your attention'))}${todo.length + bad.length + ment.length ? ` <em>${todo.length + bad.length + ment.length}</em>` : ''}</h4>${rows.length ? `<div class="tm-dlist">${rows.join('')}</div>` : `<p class="tm-dempty">${esc(T('Nothing waiting for you'))}</p>`}</section>`;
    }
    return stats + need;
  }
  function dashBottom() {
    const d = dashData(); if (!d) return '';
    const rows = d.items.slice(0, 8).map(i => dashRow(i));
    return `<section class="tm-dsec"><h4>${esc(T('Recent activity'))}</h4>${rows.length ? `<div class="tm-dlist">${rows.join('')}</div>` : `<p class="tm-dempty">${esc(T('No activity yet'))}</p>`}</section>`;
  }
  function refreshDash() {
    if (!S.pick || S.pk !== 'hives') return;
    const t = $('#tm-dtop'), l = $('#tm-pklist'), b = $('#tm-dbot');
    if (t) t.innerHTML = dashTop(); if (l) l.innerHTML = pickGrid(); if (b) b.innerHTML = dashBottom();
  }

  /* "All hives" screen: shown when you open Team, so you choose (or search for) a hive yourself */
  function pickGrid() {
    const u = me(), k = String(S.hq || '').trim().toLowerCase();
    const list = S.mine.filter(g => !k || String(g.name).toLowerCase().includes(k));
    if (!list.length) return empty(T('No hive found'));
    const d = dashData(), by = new Map();
    if (d) d.items.forEach(i => { const e = by.get(i.g.id) || { pend: 0, last: 0 }; if (i.r.status === 'pending') e.pend++; if (i.ts > e.last) e.last = i.ts; by.set(i.g.id, e); });
    return `<div class="tm-pk-grid">${list.map(g => {
      const mr = S.members.find(m => m.group_id === g.id && u && m.user_id === u.id);
      const role = g.owner_id === (u && u.id) ? 'owner' : roleOf((mr || {}).perms);
      const act = S.members.filter(m => m.group_id === g.id && m.status === 'active'), n = act.length, ex = by.get(g.id);
      const avs = act.slice(0, 4).map(m => `<i class="tm-mav" title="${esc(nameOf(m))}">${esc(nameOf(m).charAt(0).toUpperCase() || '?')}</i>`).join('') + (n > 4 ? `<i class="tm-mav more">+${n - 4}</i>` : '');
      const foot = d ? `<span class="tm-pk-last">${ex && ex.last ? esc(T('Last activity')) + ' &middot; ' + esc(ago(ex.last)) : esc(T('No activity yet'))}</span>` : '';
      return `<button type="button" class="tm-pk" data-tm="gsel" data-id="${esc(g.id)}">${ex && ex.pend ? `<span class="tm-pbadge">${esc(T('{n} pending', { n: ex.pend }))}</span>` : ''}<span class="tm-pk-av" style="background:${teamColor(g)}">${esc(String(g.name).trim().charAt(0).toUpperCase() || '?')}</span><span class="tm-pk-n">${esc(g.name)}</span><span class="tm-pk-m">${esc(T(ROLE_LABEL[role]))} &middot; ${n} ${esc(T(n === 1 ? 'member' : 'members'))}</span><span class="tm-mavs">${avs}</span>${foot}</button>`;
    }).join('')}${k ? '' : `<button type="button" class="tm-pk tm-pk-new" data-tm="gnew"><span class="tm-pk-plus">+</span><span class="tm-pk-n">${esc(T('New hive'))}</span></button>`}</div>`;
  }
  function pickHtml() {
    const tabs = `<div class="tm-jtabs" role="tablist">${[['hives', 'Hives'], ['cal', 'Calendar']].map(([k, l]) => `<button type="button" role="tab" aria-selected="${S.pk === k}" class="${S.pk === k ? 'on' : ''}" data-tm="pk-tab" data-k="${k}">${esc(T(l))}</button>`).join('')}</div>`;
    if (S.pk === 'cal') return `${tabs}<div id="tm-view">${calHtml()}</div>`;
    if (!S.all || S.all.stale) loadAllTeams();
    return `${tabs}<div id="tm-dtop">${dashTop()}</div><div class="tm-filter-bar tm-jbar"><input class="tm-search" type="search" data-tm-in="hq" placeholder="${esc(T('Search hives...'))}" value="${esc(S.hq || '')}"></div><div id="tm-pklist">${pickGrid()}</div><div id="tm-dbot">${dashBottom()}</div>`;
  }

  function inviteBanner(m) {
    const g = S.groups.find(x => x.id === m.group_id);
    return `<div class="tm-inv-box" style="margin-bottom:12px"><h4>${esc(T('You are invited to {name}', { name: g ? g.name : '' }))}</h4><div class="tm-row-btns">${btn('inv-ok', 'Accept', 'small', `data-id="${esc(m.id)}" data-g="${esc(m.group_id)}"`)}${btn('inv-no', 'Decline', 'small ghost', `data-id="${esc(m.id)}"`)}</div></div>`;
  }

  /* ----- Data tab ----- */
  function dataHtml() {
    const t = table();
    if (!t) return empty(T('No table yet'), can('columns') ? btn('tnew', 'Add table', '') : '');
    const cols = t.columns || [];
    if (!cols.length) return empty(T('This table has no columns yet'), can('columns') ? btn('stab', 'Set up columns', '', 'data-k="setup"') : `<p class="muted">${esc(T('Ask the owner to set up the columns.'))}</p>`);
    const g = gbCol(cols), view = curView();
    const add = can('add') ? btn('row-new', can('approve') ? 'Add row' : 'New request', 'tm-add-top') : '';
    const tabs = `<div class="tm-jtabs" role="tablist">${[['summary', 'Summary'], ['board', 'Board'], ['list', 'List']].map(([k, l]) => `<button type="button" role="tab" aria-selected="${view === k}" class="${view === k ? 'on' : ''}" data-tm="view" data-k="${k}">${esc(T(l))}</button>`).join('')}</div>`;
    const people = [...new Set(S.rows.filter(r => r.status === 'approved').map(whoOf).filter(Boolean))].slice(0, 12);
    const avs = people.length ? `<div class="tm-avs">${people.map(n => `<button type="button" class="tm-avb ${S.pf.includes(n) ? 'on' : ''}" data-tm="pf" data-k="${esc(n)}" title="${esc(n)}" aria-pressed="${S.pf.includes(n)}" style="background:${avColor(n)}">${esc(String(n).trim().charAt(0).toUpperCase() || '?')}</button>`).join('')}</div>` : '';
    const fcount = Object.values(S.flt).reduce((a, v) => a + v.length, 0);
    const swc = cols.find(c => c.id === S.sw && c !== g);
    const fbtn = `<button type="button" class="tm-tbtn ${fcount ? 'on' : ''}" data-tm="flt-open">${esc(T('Filter'))}${fcount ? ` (${fcount})` : ''}</button>`;
    const gbtn = view === 'board' ? `<button type="button" class="tm-tbtn ${swc ? 'on' : ''}" data-tm="sw-open">${esc(T('Group by'))}${swc ? ': ' + esc(D(swc.label)) : ''}</button>` : '';
    return `${tabs}<div class="tm-filter-bar tm-jbar"><input class="tm-search" id="tm-q" type="search" data-tm-in="q" placeholder="${esc(T(view === 'board' ? 'Search board' : 'Search this table...'))}" value="${esc(S.q)}">${avs + fbtn}${gbtn}${add}</div><div id="tm-view">${viewInner()}</div>`;
  }
  /* ----- Jira-style list: "Work" column = type icon + key + title; Done tickets get a strike-through ----- */
  const isDoneVal = v => /^(done|completed?|closed|resolved|finished|完成|已完成|已结束)$/i.test(String(v == null ? '' : v).trim());
  const isDoneRow = r => { const t = table(), g = gbCol((t && t.columns) || []); return !!g && isDoneVal(rd(r, g)); };
  const workCol = cols => cols.find(c => c.type === 'text') || cols[0];
  const TASK_ICO = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><rect width="16" height="16" rx="3" fill="#4bade8"/><path d="M4.5 8.2l2.3 2.3 4.7-4.9" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const avInit = n => esc(String(n).trim().charAt(0).toUpperCase() || '?');
  const lzClass = (c, v) => (isDoneVal(v) ? 'done' : (c.options || []).indexOf(v) <= 0 ? 'todo' : 'prog');
  function listCell(c, r) {
    const v = rd(r, c);
    if (v == null || v === '') return '';
    if (isStatus(c)) return `<span class="tm-lz ${lzClass(c, v)}">${esc(D(v))}</span>`;
    if (c.type === 'person') return `<span class="tm-pl"><span class="tm-av sm" style="background:${avColor(v)}">${avInit(v)}</span><span>${esc(v)}</span></span>`;
    if (c.type === 'select') return `<span class="tm-chip ${/urgent/i.test(v) && !/non/i.test(v) ? 'red' : ''}">${esc(D(v))}</span>`;
    return cellHtml(c, v);
  }
  function tableHtml() {
    const t = table(), cols = t.columns || [], wc = workCol(cols), rest = cols.filter(c => c !== wc);
    return `<div class="tm-table-wrap tm-jlist"><table class="tm-table"><thead><tr><th class="tm-work">${esc(T('Work'))}</th>${rest.map(c => `<th class="${isNum(c) ? 'tm-num' : ''}">${esc(D(c.label))}</th>`).join('')}<th>${esc(T('Added by'))}</th><th></th></tr></thead><tbody id="tm-tbody">${bodyHtml()}</tbody><tfoot id="tm-tfoot">${footHtml()}</tfoot></table></div>`;
  }
  /* Searching a card number ("12" or "NE-12") shows just that card, in every view */
  function keyHits() {
    const m = S.q.trim().toUpperCase().match(/^#?(?:(.+?)[-\s]?)??(\d+)$/);
    if (!m) return [];
    const pre = m[1], n = Number(m[2]);
    return S.rows.filter(r => r.seq != null && Number(r.seq) === n && (!pre || prefixOf(table()) === pre));
  }
  function viewInner() { if (S.pick) return calHtml(); const hit = keyHits(); if (hit.length) return `<div class="tm-hits">${hit.map(cardHtml).join('')}</div>`; const v = curView(); return v === 'board' ? boardHtml() : v === 'calendar' ? calHtml() : v === 'summary' ? summaryHtml() : tableHtml(); }

  /* ----- Jira-style board ----- */
  const isStatus = c => c.type === 'select' && /^(status|状态)$/i.test(String(c.label || '').trim());
  const groupCols = cols => cols.filter(c => c.type === 'select' || c.type === 'person');
  const gbCol = cols => cols.find(isStatus) || null; /* Jira-style: board columns = the built-in Status column; Urgency etc. are just labels on the card */
  const curView = () => (S.view === 'summary' ? S.view : (S.view === 'list' || !gbCol((table() || {}).columns || []) ? 'list' : 'board'));
  const boardKeys = c => (c.type === 'person' ? peopleOpts('') : (c.options || []));
  const avColor = n => { let h = 0; for (const ch of String(n)) h = (h * 31 + ch.charCodeAt(0)) % 360; return `hsl(${h} 45% 40%)`; };
  function boardHtml() {
    const t = table(), cols = t.columns || [], g = gbCol(cols), rows = visibleRows();
    const sw = S.sw && g ? cols.find(c => c.id === S.sw && c !== g) : null;
    if (!sw) return boardCols(rows, true);
    const keys = sw.type === 'person' ? peopleOpts('') : (sw.options || []);
    const lanes = keys.map(k => ({ k, rows: rows.filter(r => (rd(r, sw) || '') === k) }));
    const rest = rows.filter(r => !keys.includes(rd(r, sw) || ''));
    if (rest.length) lanes.push({ k: '', rows: rest });
    const shown = lanes.filter(l => l.rows.length);
    if (!shown.length) return boardCols(rows, true);
    return shown.map(l => `<div class="tm-lane"><div class="tm-lanehead"><b>${esc(l.k ? D(l.k) : T('No value'))}</b><span class="tm-bcount">${l.rows.length}</span></div>${boardCols(l.rows, false)}</div>`).join('');
  }
  function boardCols(rows, full) {
    const t = table(), cols = t.columns || [], g = gbCol(cols);
    const by = new Map(boardKeys(g).map(k => [k, []])), none = [];
    rows.forEach(r => { const v = rd(r, g); (by.get(v) || none).push(r); });
    const list = [...by].map(([k, rs]) => ({ k, rows: rs }));
    if (none.length) { if (list.length) list[0].rows.push(...none); else list.unshift({ k: '', rows: none }); } /* tickets with no status yet land in the first column, like a new Jira ticket */
    const canCol = full && can('columns') && g.type === 'select';
    if (!list.length && !canCol) return empty(T('No rows yet.'));
    return `<div class="tm-board">${list.map(col => `<section class="tm-bcol" data-k="${esc(col.k)}"><header class="tm-bhead"><b>${esc(col.k ? D(col.k) : T('No value'))}</b><span class="tm-bcount">${col.rows.length}</span>${can('add') && col.k ? `<button type="button" class="tm-bplus" data-tm="row-new" data-k="${esc(col.k)}" aria-label="${esc(T('Add row'))}">+</button>` : ''}${canCol && col.k ? `<button type="button" class="tm-bplus tm-bmenu" data-tm="bcol-menu" data-k="${esc(col.k)}" aria-label="${esc(T('Actions'))}">&#8943;</button>` : ''}</header><div class="tm-bbody">${col.rows.map(cardHtml).join('') || `<div class="tm-bempty">${esc(T('No cards yet'))}</div>`}</div></section>`).join('')}${canCol ? `<section class="tm-bnew"><button type="button" class="tm-baddcol" data-tm="bcol-add" title="${esc(T('Add column'))}" aria-label="${esc(T('Add column'))}">+</button></section>` : ''}</div>`;
  }
  /* ----- Calendar / Summary views and the Filter / Group sheets ----- */
  /* Team calendar: every hive you belong to, in the same hexagon style as the Home calendar */
  const pad2 = n => String(n).padStart(2, '0');
  const dayKey = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  const canViewGroup = g => { const u = me(); return !!u && (g.owner_id === u.id || S.members.some(m => m.group_id === g.id && m.user_id === u.id && m.status === 'active' && (m.perms || {}).view !== false)); };
  function staleAll() { if (S.all) S.all.stale = true; }
  async function loadAllTeams() {
    const prev = S.all && !S.all.err ? S.all : null;
    const box = prev && prev.tables ? { loading: true, quiet: true, tables: prev.tables, rows: prev.rows } : { loading: true }; S.all = box;
    try {
      const ids = S.mine.filter(canViewGroup).map(g => g.id);
      const tables = ids.length ? await q(cl().from('sh_team_tables').select('*').in('group_id', ids)) : [];
      const lists = await Promise.all(tables.map(t => rowsQ(t.id)));
      if (S.all !== box) return; /* something changed while loading */
      Object.assign(box, { loading: false, quiet: false, tables, rows: [].concat(...lists) });
    } catch (e) {
      if (S.all !== box) return;
      Object.assign(box, { loading: false, err: errMsg(e) });
    }
    const v = $('#tm-view'); if (v && S.pick && S.pk === 'cal') v.innerHTML = viewInner();
    refreshDash();
  }
  /* One entry per card per day: "new" = added that day, "due" = a Date cell falls on that day */
  function teamEvents() {
    const by = {}, a = S.all || {};
    const tables = new Map((a.tables || []).map(t => [t.id, t]));
    const groups = new Map(S.mine.filter(canViewGroup).map(g => [g.id, g]));
    (a.rows || []).forEach(r => {
      const t = tables.get(r.table_id), g = t && groups.get(t.group_id);
      if (!g || r.status === 'rejected') return;
      const cols = t.columns || [], tcol = cols.find(c => c.type === 'text') || cols[0];
      const title = (tcol && cellVal(tcol, rd(r, tcol))) || T('(untitled)');
      const key = r.seq != null ? prefixOf(t) + '-' + r.seq : '';
      const days = {};
      const made = new Date(r.created_at);
      if (!isNaN(made)) days[dayKey(made)] = { isNew: true, due: [] };
      cols.filter(c => c.type === 'date').forEach(c => {
        const d = String(rd(r, c) || '').slice(0, 10);
        if (/^\d{4}-\d{2}-\d{2}$/.test(d)) (days[d] = days[d] || { isNew: false, due: [] }).due.push(D(c.label));
      });
      Object.entries(days).forEach(([d, x]) => (by[d] = by[d] || []).push({ r, t, g, key, title, isNew: x.isNew, due: x.due }));
    });
    return by;
  }
  function calHtml() {
    if (!S.all || S.all.stale) loadAllTeams();
    if (S.all.loading && !S.all.quiet) return empty(T('Loading...'));
    if (S.all.err) return empty(S.all.err);
    const now = new Date(), y = S.cal ? S.cal.y : now.getFullYear(), m = S.cal ? S.cal.m : now.getMonth();
    const todayK = dayKey(now), month = `${y}-${pad2(m + 1)}`;
    const sel = S.day && S.day.startsWith(month) ? S.day : (todayK.startsWith(month) ? todayK : `${month}-01`);
    const term = S.q.trim().toLowerCase(), by = teamEvents();
    if (term) Object.keys(by).forEach(d => { by[d] = by[d].filter(e => (e.title + ' ' + e.key + ' ' + e.g.name).toLowerCase().includes(term)); });
    const days = new Date(y, m + 1, 0).getDate(), lead = (new Date(y, m, 1).getDay() + 6) % 7;
    let cells = '<span class="cal-blank"></span>'.repeat(lead);
    for (let d = 1; d <= days; d++) {
      const k = `${month}-${pad2(d)}`, ev = by[k] || [], fresh = ev.filter(e => e.isNew).length;
      const teams = [...new Map(ev.map(e => [e.g.id, e.g])).values()];
      const label = [k, fresh ? `${T('New')} ${fresh}` : '', ev.some(e => e.due.length) ? T('Due') : '', teams.map(g => g.name).join(', ')].filter(Boolean).join(' · ');
      cells += `<button type="button" class="cal-day ${k === todayK ? 'today' : ''} ${k === sel ? 'sel' : ''} ${ev.length ? 'has' : ''}" data-tm="cal-day" data-date="${k}" aria-label="${esc(label)}" aria-pressed="${k === sel}"><span>${d}</span>${fresh ? `<em class="tm-newn">+${fresh}</em>` : ''}${teams.length ? `<span class="cal-dots">${teams.slice(0, 4).map(g => `<i class="tm-tdot" style="background:${teamColor(g)}"></i>`).join('')}</span>` : ''}</button>`;
    }
    cells += '<span class="cal-blank"></span>'.repeat((7 - (lead + days) % 7) % 7);
    const head = [0, 1, 2, 3, 4, 5, 6].map(i => `<span class="cal-w">${esc(new Date(2024, 0, 1 + i).toLocaleDateString(LOC(), { weekday: 'narrow' }))}</span>`).join('');
    const title = new Date(y, m, 1).toLocaleDateString(LOC(), { month: 'long', year: 'numeric' });
    const legend = S.mine.filter(canViewGroup).map(g => `<span><i class="tm-tdot" style="background:${teamColor(g)}"></i>${esc(g.name)}</span>`).join('');
    const list = (by[sel] || []).slice().sort((a, b) => a.g.name.localeCompare(b.g.name));
    const items = list.map(e => `<button type="button" class="tm-ev" data-tm="cal-open" data-id="${esc(e.r.id)}"><i class="tm-tdot" style="background:${teamColor(e.g)}"></i><span class="tm-evtx"><b>${e.key ? `<span class="tm-key">${esc(e.key)}</span> ` : ''}${esc(e.title)}</b><small>${esc(e.g.name)} · ${esc(e.t.name)}</small></span>${e.isNew ? `<span class="tm-st pending">${esc(T('New'))}</span>` : ''}${e.due.length ? `<span class="tm-st">${esc(T('Due'))}: ${esc(e.due.join(', '))}</span>` : ''}</button>`).join('');
    return `<div class="tm-cal"><div class="tm-calcols"><div class="tm-month"><div class="cal-head"><button type="button" class="icon-btn" data-tm="cal-nav" data-d="-1" aria-label="${esc(T('Previous month'))}">&#8249;</button><span class="cal-title"><b>${esc(title)}</b>${S.cal ? `<button type="button" class="cal-today" data-tm="cal-nav" data-d="0">${esc(T('Today'))}</button>` : ''}</span><button type="button" class="icon-btn" data-tm="cal-nav" data-d="1" aria-label="${esc(T('Next month'))}">&#8250;</button></div><div class="tm-legend">${legend}<span class="tm-lnew"><em class="tm-newn">+1</em>${esc(T('New card'))}</span></div><div class="cal-grid">${head}${cells}</div></div><div class="tm-dayside"><h4 class="tm-dayh">${esc(fmtDate(sel))}</h4><div class="tm-evlist">${items || `<p class="muted">${esc(T('Nothing on this day.'))}</p>`}</div></div></div></div>`;
  }
  function summaryHtml() {
    const t = table(), cols = t.columns || [], g = gbCol(cols), rows = visibleRows(), total = rows.length;
    const box = (title, pairs) => `<div class="tm-sumbox"><h4>${esc(title)}</h4>${pairs.map(([k, n]) => `<div class="tm-sumrow"><span>${esc(k ? D(k) : T('No value'))}</span><i><u style="width:${total ? Math.round(n * 100 / total) : 0}%"></u></i><b>${n}</b></div>`).join('') || '<p class="muted">-</p>'}</div>`;
    const out = [`<div class="tm-sumbox tm-sumtot"><h4>${esc(T('Total cards'))}</h4><b>${total}</b></div>`];
    if (g) {
      const keys = g.options || [], m = new Map(keys.map(k => [k, 0]));
      rows.forEach(r => { const v = rd(r, g), k = keys.includes(v) ? v : keys[0]; if (k != null) m.set(k, m.get(k) + 1); });
      out.push(box(D(g.label), [...m]));
    }
    cols.filter(c => (c.type === 'select' || c.type === 'person') && c !== g).forEach(c => {
      const keys = c.type === 'person' ? peopleOpts('') : (c.options || []), m = new Map(keys.map(k => [k, 0]));
      rows.forEach(r => { const v = rd(r, c) || ''; m.set(v, (m.get(v) || 0) + 1); });
      out.push(box(D(c.label), [...m].filter(([k, n]) => n > 0 || k)));
    });
    return `<div class="tm-sumgrid">${out.join('')}</div>`;
  }
  function fltSheet() {
    const t = table(), cols = (t.columns || []).filter(c => c.type === 'select' || c.type === 'person');
    const body = cols.map(c => {
      const opts = c.type === 'person' ? peopleOpts('') : (c.options || []);
      return `<div class="tm-fgrp"><span>${esc(D(c.label))}</span><div class="tm-fchips">${opts.map(o => `<label class="tm-fchip"><input type="checkbox" data-tm-in="flt" data-c="${esc(c.id)}" value="${esc(o)}" ${(S.flt[c.id] || []).includes(o) ? 'checked' : ''}><span>${esc(D(o))}</span></label>`).join('')}</div></div>`;
    }).join('');
    sheet('Filter', `${body || `<p class="muted">${esc(T('No cells to filter by.'))}</p>`}<div class="tm-actions">${btn('flt-clear', 'Clear all', 'small ghost')}</div>`);
  }
  function swSheet() {
    const t = table(), g = gbCol(t.columns || []), cols = (t.columns || []).filter(c => (c.type === 'select' || c.type === 'person') && c !== g);
    sheet('Group by', `<div class="tm-moverow"><button type="button" class="btn small ${S.sw ? 'ghost' : ''}" data-tm="sw-set" data-k="">${esc(T('None'))}</button>${cols.map(c => `<button type="button" class="btn small ${S.sw === c.id ? '' : 'ghost'}" data-tm="sw-set" data-k="${esc(c.id)}">${esc(D(c.label))}</button>`).join('')}</div><p class="tm-rnote">${esc(T('Group the board into rows (swimlanes).'))}</p>`);
  }
  function cardHtml(r) {
    const t = table(), cols = t.columns || [], g = gbCol(cols);
    const tcol = cols.find(c => c.type === 'text') || cols[0];
    const title = cellVal(tcol, rd(r, tcol)) || T('(untitled)');
    const sel = [], num = [];
    let who = '';
    cols.forEach(c => {
      const v = rd(r, c);
      if (c.type === 'person' && !who && v) who = v;
      if (c === tcol || c === g || v == null || v === '') return;
      if (c.type === 'select') sel.push(`<span class="tm-chip ${/urgent/i.test(v) && !/non/i.test(v) ? 'red' : ''}">${esc(D(v))}</span>`);
      else if (isNum(c)) num.push(`<span class="tm-chip">${esc(D(c.label))} ${esc(cellVal(c, v))}</span>`);
    });
    const chips = [...sel, ...num].slice(0, 3).join('');
    const name = who || subName(r);
    return `<article class="tm-card${isDoneRow(r) ? ' done' : ''}" draggable="${canEditRow(r) ? 'true' : 'false'}" data-tm="card" data-id="${esc(r.id)}"><div class="tm-ctitle">${esc(title)}</div>${chips ? `<div class="tm-cchips">${chips}</div>` : ''}<div class="tm-cfoot"><span>${keyOf(r) ? `<b class="tm-key">${esc(keyOf(r))}</b> &middot; ` : ''}${esc(fmtDate(r.created_at))}${cmBadge(r.id)}</span><span class="tm-av" style="background:${avColor(name)}" title="${esc(name)}">${esc(String(name).trim().charAt(0).toUpperCase() || '?')}</span></div></article>`;
  }
  function openCard(id) {
    const r = S.rows.find(x => x.id === id); if (!r) return;
    S.cmEdit = null; S.cmPick = {};
    const t = table(), cols = t.columns || [], g = gbCol(cols);
    const tcol = cols.find(c => c.type === 'text') || cols[0];
    const title = cellVal(tcol, rd(r, tcol)) || T('(untitled)');
    const rowsHtml = cols.map(c => { const v = rd(r, c); return `<div class="tm-drow"><span>${esc(D(c.label))}</span><div>${v == null || v === '' ? '<i class="muted">-</i>' : cellHtml(c, v)}</div></div>`; }).join('');
    const move = g && canEditRow(r) ? `<div class="tm-move"><span>${esc(T('Move to'))}</span><div class="tm-moverow">${boardKeys(g).map(k => `<button type="button" class="btn small ${rd(r, g) === k ? '' : 'ghost'}" data-tm="move" data-id="${esc(r.id)}" data-k="${esc(k)}">${esc(D(k))}</button>`).join('')}</div></div>` : '';
    const acts = `<div class="tm-actions">${canEditRow(r) ? btn('row-edit', 'Edit', 'small ghost', `data-id="${esc(r.id)}"`) : ''}${can('delete') ? btn('row-del', 'Delete', 'small danger', `data-id="${esc(r.id)}"`) : ''}</div>`;
    sheet((keyOf(r) ? keyOf(r) + ' · ' : '') + title, `${move}${rowsHtml}<div class="tm-drow"><span>${esc(T('Added by'))}</span><div>${esc(subName(r))} &middot; ${esc(fmtDate(r.created_at))}</div></div>${acts}${cmSection(r)}`);
    S.cmEdit = null; S.cmPick = {};
    const unread = cmUnreadFor(r.id);
    if (unread.length) { cmMarkSeen(unread.map(c => c.id)); updateNavDots(); render(); }
  }
  async function moveRow(id, k) {
    const t = table(), g = gbCol((t && t.columns) || []), r = S.rows.find(x => x.id === id);
    if (!r || !g || !canEditRow(r) || (rd(r, g) || '') === k) return;
    const old = r.data, data = Object.assign({}, old || {}, { [g.id]: k });
    r.data = data; staleAll(); render();
    try { await q(cl().from('sh_team_rows').update({ data }).eq('id', id)); toast(T('Moved')); }
    catch (e) { r.data = old; render(); toast(errMsg(e)); }
  }
  function visibleRows() {
    const t = table(), cols = t.columns || [], term = S.q.trim().toLowerCase();
    return S.rows.filter(r => r.status === 'approved'
      && (!S.pf.length || S.pf.includes(whoOf(r)))
      && Object.entries(S.flt).every(([id, vals]) => !vals.length || vals.includes(String(rd(r, { id }) || '')))
      && (!term || cols.some(c => String(cellVal(c, rd(r, c))).toLowerCase().includes(term)) || keyOf(r).toLowerCase().includes(term)));
  }
  function bodyHtml() {
    const t = table(), cols = t.columns || [], wc = workCol(cols), rest = cols.filter(c => c !== wc), rows = visibleRows();
    if (!rows.length) return `<tr><td colspan="${rest.length + 3}" class="muted">${esc(S.q ? T('Nothing matches your search.') : T('No rows yet.'))}</td></tr>`;
    return rows.map(r => {
      const k = keyOf(r), title = cellVal(wc, rd(r, wc)) || T('(untitled)'), by = subName(r);
      return `<tr class="${isDoneRow(r) ? 'done' : ''}" data-tm="card" data-id="${esc(r.id)}"><td class="tm-work" data-label="${esc(T('Work'))}"><div class="tm-wk"><span class="tm-ti">${TASK_ICO}</span>${k ? `<b class="tm-key">${esc(k)}</b>` : ''}<span class="tm-wt">${esc(title)}</span></div></td>${rest.map(c => `<td class="${isNum(c) ? 'tm-num' : ''}" data-label="${esc(D(c.label))}">${listCell(c, r)}</td>`).join('')}<td class="tm-sub-by" data-label="${esc(T('Added by'))}"><span class="tm-pl"><span class="tm-av sm" style="background:${avColor(by)}">${avInit(by)}</span><span>${esc(by)}<div class="tm-rnote">${esc(fmtDate(r.created_at))}</div></span></span></td><td><div class="tm-row-btns">${canEditRow(r) ? btn('row-edit', 'Edit', 'small ghost', `data-id="${esc(r.id)}"`) : ''}${can('delete') ? btn('row-del', 'Delete', 'small danger', `data-id="${esc(r.id)}"`) : ''}</div></td></tr>`;
    }).join('');
  }
  function footHtml() {
    const t = table(), cols = t.columns || [], wc = workCol(cols), rest = cols.filter(c => c !== wc), rows = visibleRows();
    if (!rows.length || !rest.some(isNum)) return '';
    const cells = rest.map(c => {
      if (!isNum(c)) return '<td></td>';
      const sum = rows.reduce((a, r) => a + (Number(rd(r, c)) || 0), 0);
      return `<td class="tm-num" data-label="${esc(T('Total'))}: ${esc(D(c.label))}">${esc(fmtNum(c, Math.round(sum * 100) / 100))}</td>`;
    }).join('');
    return `<tr><td class="tm-work">${esc(T('Total'))}</td>${cells}<td></td><td></td></tr>`;
  }

  /* ----- Requests tab ----- */
  function reqHtml() {
    const t = table(); if (!t) return empty(T('No table yet'));
    const cols = t.columns || [], u = me();
    const list = S.rows.filter(r => r.status !== 'approved').sort((a, b) => (a.status === 'pending' ? 0 : 1) - (b.status === 'pending' ? 0 : 1) || String(b.created_at).localeCompare(String(a.created_at)));
    if (!list.length) return empty(can('approve') ? T('No requests waiting.') : T('You have no open requests.'));
    return `<div class="tm-mem-list">${list.map(r => {
      const own = u && r.submitted_by === u.id;
      const first = cols.map(c => cellVal(c, rd(r, c))).find(v => v !== '') || T('New request');
      const acts = [];
      if (r.status === 'pending' && can('approve')) acts.push(btn('req-ok', 'Approve', 'small', `data-id="${esc(r.id)}"`), btn('req-no', 'Reject', 'small danger', `data-id="${esc(r.id)}"`));
      if (own && canEditRow(r)) acts.push(btn('row-edit', 'Edit', 'small ghost', `data-id="${esc(r.id)}"`));
      if (own) acts.push(btn('req-del', 'Withdraw', 'small ghost', `data-id="${esc(r.id)}"`));
      return `<div class="tm-mem-card"><div class="tm-mem-top"><div><b>${esc((keyOf(r) ? keyOf(r) + ' \u00b7 ' : '') + first)}</b><div class="tm-rnote">${esc(subName(r))} &middot; ${esc(fmtDate(r.created_at))}</div></div><span class="tm-st ${esc(r.status)}">${esc(T(r.status === 'pending' ? 'Pending' : 'Rejected'))}</span></div>
        <div class="tm-mem-perms-summary">${cols.map(c => { const v = cellVal(c, rd(r, c)); return v === '' ? '' : `<span class="tag">${esc(D(c.label))}: ${esc(v)}</span>`; }).join('')}</div>
        ${r.status === 'rejected' && r.review_note ? `<div class="tm-rnote">${esc(T('Rejected'))}: ${esc(r.review_note)}</div>` : ''}
        ${acts.length ? `<div class="tm-row-btns" style="margin-top:8px">${acts.join('')}</div>` : ''}</div>`;
    }).join('')}</div>`;
  }

  /* ----- Members tab: Jira-style users table ----- */
  function memTable() {
    const g = grp(), u = me(), term = S.mq.trim().toLowerCase(), invTab = S.mtab === 'invited';
    const list = S.members.filter(m => m.group_id === S.gid && (m.status === 'invited') === invTab)
      .map(m => ({ m, ownerRow: !!(m.user_id && m.user_id === g.owner_id) }))
      .map(x => Object.assign(x, { role: x.ownerRow ? 'owner' : roleOf(x.m.perms) }))
      .filter(x => (!S.mrf || x.role === S.mrf) && (!term || (nameOf(x.m) + ' ' + (x.m.email || '') + ' ' + (x.m.title || '')).toLowerCase().includes(term)))
      .sort((a, b) => nameOf(a.m).localeCompare(nameOf(b.m)));
    const head = `<thead><tr><th>${esc(T('Name'))}</th><th>${esc(T('Email'))}</th><th>${esc(T('Type'))}</th><th>${esc(T('Role'))}</th><th>${esc(T('Action'))}</th></tr></thead>`;
    const rows = list.map(({ m, ownerRow, role }) => {
      const self = !!(u && m.user_id === u.id), nm = nameOf(m);
      const roleCell = can('members') && !ownerRow && !self
        ? `<select class="tm-rolesel" data-tm-in="mroleq" data-id="${esc(m.id)}" aria-label="${esc(T('Role'))}">${['manager', 'member', 'viewer', 'custom'].map(r => `<option value="${r}" ${r === role ? 'selected' : ''}>${esc(T(ROLE_LABEL[r]))}</option>`).join('')}</select>`
        : `<span class="tm-st">${esc(T(ROLE_LABEL[role]))}</span>`;
      const acts = [];
      if (self && !invTab) acts.push(btn('my-name', 'Edit my name', 'small ghost'));
      if (!ownerRow && can('members')) acts.push(btn('mem-edit', 'Edit', 'small ghost', `data-id="${esc(m.id)}"`));
      if (!ownerRow && (can('members') || self)) acts.push(btn('mem-del', invTab ? 'Cancel invite' : self ? 'Leave' : 'Remove', 'small danger', `data-id="${esc(m.id)}"`));
      return `<tr><td data-label="${esc(T('Name'))}"><div class="tm-who"><span class="tm-av" style="background:${avColor(nm)}">${esc(String(nm).trim().charAt(0).toUpperCase() || '?')}</span><span><b>${esc(nm)}</b>${self ? ' (' + esc(T('You')) + ')' : ''}${m.title ? `<div class="tm-rnote">${esc(m.title)}</div>` : ''}</span></div></td><td data-label="${esc(T('Email'))}">${esc(m.email || '-')}</td><td data-label="${esc(T('Type'))}">${esc(T('User'))}</td><td data-label="${esc(T('Role'))}">${roleCell}</td><td data-label="${esc(T('Action'))}"><div class="tm-row-btns">${acts.join('')}</div></td></tr>`;
    }).join('') || `<tr><td colspan="5" class="muted">${esc(T('No members match.'))}</td></tr>`;
    return `<div class="tm-table-wrap"><table class="tm-table">${head}<tbody>${rows}</tbody></table></div>`;
  }
  function membersHtml() {
    const invN = S.members.filter(m => m.group_id === S.gid && m.status === 'invited').length;
    const tabs = `<div class="tm-jtabs">${[['current', T('Current users')], ['invited', T('Invited') + ' (' + invN + ')']].map(([k, l]) => `<button type="button" class="${S.mtab === k ? 'on' : ''}" data-tm="mtab" data-k="${k}">${esc(l)}</button>`).join('')}</div>`;
    const roles = ['owner', 'manager', 'member', 'viewer', 'custom'];
    const bar = `<div class="tm-filter-bar tm-jbar"><input class="tm-search" type="search" data-tm-in="mq" placeholder="${esc(T('Search members...'))}" value="${esc(S.mq)}"><select class="tm-gb" data-tm-in="mrf" aria-label="${esc(T('Role'))}"><option value="">${esc(T('All roles'))}</option>${roles.map(r => `<option value="${r}" ${S.mrf === r ? 'selected' : ''}>${esc(T(ROLE_LABEL[r]))}</option>`).join('')}</select>${can('members') ? btn('inv-open', 'Invite a colleague', 'small tm-minvite') : ''}</div>`;
    return `${tabs}${bar}<div id="tm-mlist">${memTable()}</div>`;
  }

  /* ----- Setup tab ----- */
  function initSetup() {
    const t = table();
    if (!t) { S.tname = ''; S.colsFor = null; return; }
    if (S.colsFor === t.id) return;
    S.tname = t.name; S.tprefix = t.prefix || ''; S.colsFor = t.id; S.etbl = false; S.egrp = false;
  }
  const typeLabel = c => T((TYPES.find(t => t[0] === c.type) || [0, c.type])[1]);
  const cloneCols = () => JSON.parse(JSON.stringify((table() || {}).columns || []));
  async function saveCols(cols) {
    await q(cl().from('sh_team_tables').update({ columns: cols }).eq('id', S.tid));
    toast(T('Saved')); await loadGroup();
  }
  async function propagateRenames(colId, pairs) {
    const map = new Map(pairs);
    const hit = S.rows.filter(r => map.has((r.data || {})[colId]));
    await Promise.all(hit.map(r => q(cl().from('sh_team_rows').update({ data: Object.assign({}, r.data, { [colId]: map.get(r.data[colId]) }) }).eq('id', r.id))));
  }
  function fieldsTable() {
    const t = table(), cols = t.columns || [], g = gbCol(cols), term = S.fq.trim().toLowerCase();
    const list = cols.map((c, i) => ({ c, i })).filter(x => (!S.ft || x.c.type === S.ft) && (!term || (x.c.label + ' ' + (x.c.desc || '')).toLowerCase().includes(term)));
    if (!list.length) return `<div class="tm-table-wrap tm-fwrap"><table class="tm-table"><tbody><tr><td class="muted">${esc(cols.length ? T('No cells match.') : T('No cells yet. Add one, or use a quick add below.'))}</td></tr></tbody></table></div>`;
    return `<div class="tm-table-wrap tm-fwrap"><table class="tm-table tm-ftable"><thead><tr><th>${esc(T('Name'))}</th><th>${esc(T('Cell type'))}</th><th>${esc(T('Description'))}</th><th>${esc(T('Actions'))}</th></tr></thead><tbody>${list.map(({ c, i }) => `<tr>
      <td data-label="${esc(T('Name'))}"><b>${esc(c.label)}</b>${c.required ? `<span class="tm-lock">${esc(T('Required'))}</span>` : ''}${g && g.id === c.id ? `<span class="tm-lock on">${esc(T('Board'))}</span>` : ''}</td>
      <td data-label="${esc(T('Cell type'))}">${esc(typeLabel(c))}</td>
      <td data-label="${esc(T('Description'))}">${esc(c.desc || '')}${c.type === 'select' && (c.options || []).length ? `<div class="tm-rnote">${esc(c.options.join(' · '))}</div>` : ''}</td>
      <td><details class="tm-menu"><summary aria-label="${esc(T('Actions'))}">&#8943;</summary><div class="tm-menu-pop">
        <button type="button" data-tm="fld-edit" data-i="${i}">${esc(T('Edit'))}</button>
        ${i > 0 ? `<button type="button" data-tm="fld-move" data-i="${i}" data-d="-1">${esc(T('Move up'))}</button>` : ''}
        ${i < cols.length - 1 ? `<button type="button" data-tm="fld-move" data-i="${i}" data-d="1">${esc(T('Move down'))}</button>` : ''}
        <button type="button" class="danger" data-tm="fld-del" data-i="${i}">${esc(T('Delete'))}</button></div></details></td></tr>`).join('')}</tbody></table></div>`;
  }
  const TPL_DESC = { procurement: 'Buy things: stock, quantity, urgency', leave: 'Leave type, dates and reason', repair: 'Report a fault: where and how urgent', expense: 'Claims with amount and receipt', task: 'Who does what, by when', booking: 'Rooms, car or equipment' };
  function fieldsHtml() {
    const t = table(), cols = (t && t.columns) || [], none = !cols.length;
    const quick = `<div class="tm-presets">${PRESET_COLS.map((p, i) => btn('col-preset', p.k, 'small ghost', `data-i="${i}"`)).join('')}</div>`;
    const cards = `<div class="tm-tplgrid">${TEMPLATES.map(x => `<button type="button" class="tm-tplcard" data-tm="col-template" data-id="${esc(x.id)}"><b>${esc(T(x.name))}</b><small>${esc(T(TPL_DESC[x.id] || ''))}</small></button>`).join('')}</div>`;
    const head = `<div class="tm-sec-head"><h4>${esc(T('Cells'))}</h4>${btn('fld-add', 'Add cell', '')}</div>`;
    if (none) return `${head}<p class="tm-hint">${esc(T('Pick a template to get started. You can change everything later.'))}</p>${cards}
      <details class="tm-more"><summary>${esc(T('Or add cells one by one'))}</summary>${quick}</details>`;
    return `${head}<p class="tm-hint">${esc(T('Cells are the questions on each request. Add, rename or reorder them here.'))}</p>
      ${cols.length > 8 ? `<div class="tm-filter-bar"><input class="tm-search" type="search" data-tm-in="fq" placeholder="${esc(T('Search'))}" value="${esc(S.fq)}">
        <select class="tm-gb" data-tm-in="ft" aria-label="${esc(T('Cell type'))}"><option value="">${esc(T('Cell type'))}: ${esc(T('All'))}</option>${TYPES.map(t => `<option value="${t[0]}" ${S.ft === t[0] ? 'selected' : ''}>${esc(T(t[1]))}</option>`).join('')}</select></div>` : ''}
      <div id="tm-flist">${fieldsTable()}</div>`;
  }
  function setupHtml() {
    const t = table(), g = grp();
    let out = '';
    if (t) initSetup();
    if (isOwner() && S.egrp) {
      out += `<div class="tm-inv-box tm-compact"><div class="tm-sec-head"><h4>${esc(T('Hive'))}</h4></div>${S.egrp
        ? `<div class="tm-inline"><input type="text" id="tm-gname" value="${esc(g.name)}" aria-label="${esc(T('Hive name'))}">${btn('group-save', 'Save name', 'small')}${btn('grp-cancel', 'Cancel', 'small ghost')}${btn('group-del', 'Delete this hive', 'small danger')}</div>`
        : `<div class="tm-inforow"><div class="tm-infotx"><b>${esc(g.name)}</b></div></div>`}</div>`;
    }

    if (t) {
      initSetup();
      const tview = `<div class="tm-inforow"><div class="tm-infotx"><b>${esc(t.name)}</b><span class="tm-rnote">${esc(T('Card number prefix'))}: ${esc(t.prefix || prefixOf(t))}</span></div>${btn('tbl-edit', 'Edit', 'small ghost')}</div>`;
      const tedit = `<div class="tm-inline"><input type="text" data-tm-in="tname" value="${esc(S.tname)}" aria-label="${esc(T('Table name'))}">${btn('tname-save', 'Save', 'small')}${btn('tbl-cancel', 'Cancel', 'small ghost')}${btn('tbl-del', 'Delete this table', 'small danger')}</div>
        <label class="field" style="margin-top:8px"><span>${esc(T('Card number prefix'))}</span><input type="text" maxlength="6" data-tm-in="tprefix" value="${esc(S.tprefix)}" placeholder="${esc(prefixOf(t))}"></label>`;
      out += `<div class="tm-inv-box tm-compact"><div class="tm-sec-head"><h4>${esc(T('Table'))}</h4>${btn('tnew', 'New table', 'small ghost')}</div>${S.etbl ? tedit : tview}</div>`;
      out += fieldsHtml();
    } else out += empty(T('No table yet'), btn('tnew', 'Add table', ''));
    return out;
  }
  const optRow = v => `<div class="tm-optrow"><input type="text" name="opt" value="${esc(v)}" data-orig="${esc(v)}" placeholder="${esc(T('Option'))}"><button type="button" class="tm-optx" data-tm="opt-del" aria-label="${esc(T('Remove'))}">&times;</button></div>`;
  function fieldForm(i) {
    const cols = (table() || {}).columns || [];
    const c = i >= 0 ? cols[i] : { type: 'text', options: [], label: '', desc: '', required: false };
    const typeBox = i >= 0
      ? `<div class="tm-ftype-ro">${esc(typeLabel(c))}</div><input type="hidden" name="ftype" value="${esc(c.type)}">`
      : `<div class="rep-pick tm-pick tm-types">${TYPES.map(t => `<label><input type="radio" name="ftype" value="${t[0]}" data-tm-in="ftype" ${c.type === t[0] ? 'checked' : ''}><span>${esc(T(t[1]))}</span></label>`).join('')}</div>`;
    sheet(i >= 0 ? 'Edit cell' : 'Add cell', `<form id="tm-fform" data-tmform data-i="${i}">
      <label class="field"><span>${esc(T('Name'))} *</span><input type="text" name="label" value="${esc(c.label)}"></label>
      <div class="field"><span>${esc(T('Cell type'))}</span>${typeBox}</div>
      <div class="field tm-optbox ${c.type === 'select' ? '' : 'hidden'}" id="tm-optbox"><span>${esc(T('Options'))}</span><div id="tm-optlist">${(c.options || []).map(optRow).join('')}</div>${btn('opt-add', 'Add option', 'small ghost')}</div>
      <label class="field"><span>${esc(T('Description'))}</span><input type="text" name="desc" value="${esc(c.desc || '')}"></label>
      <label class="check"><input type="checkbox" name="required" ${c.required ? 'checked' : ''}> ${esc(T('Required'))}</label>
      <div class="form-actions"><button type="button" class="btn" data-tm="field-save" data-tm-primary>${esc(T('Save'))}</button></div></form>`);
  }
  function nameSheet(title, label, val, act, attrs) {
    sheet(title, `<form id="tm-nmform" data-tmform><label class="field"><span>${esc(T(label))}</span><input type="text" name="nm" value="${esc(val)}"></label>
      <div class="form-actions"><button type="button" class="btn" data-tm="${act}" ${attrs || ''} data-tm-primary>${esc(T('Save'))}</button></div></form>`);
  }

  /* ---------------- modals ---------------- */
  function groupForm() {
    sheet('New hive', `<form id="tm-gform" data-tmform>
      <label class="field"><span>${esc(T('Hive name'))}</span><input type="text" name="gname"></label>
      <label class="field"><span>${esc(T('Your name'))}</span><input type="text" name="dname" value="${esc(myName())}"></label>
      <label class="field"><span>${esc(T('Your title in this hive'))}</span><input type="text" name="title"></label>
      <div class="form-actions"><button type="button" class="btn" data-tm="gcreate" data-tm-primary>${esc(T('Create hive'))}</button></div></form>`);
  }
  function tableForm() {
    const picks = [['', 'Blank table']].concat(TEMPLATES.map(t => [t.id, t.name]));
    sheet('New table', `<form id="tm-tform" data-tmform><label class="field"><span>${esc(T('Table name'))}</span><input type="text" name="tname" placeholder="${esc(T('e.g. Leave application'))}"></label>
      <div class="field"><span>${esc(T('Start from'))}</span><div class="rep-pick tm-pick" role="radiogroup">${picks.map(([id, n], i) => `<label><input type="radio" name="tpl" value="${esc(id)}" data-tm-in="tpl" ${i === 0 ? 'checked' : ''}><span>${esc(T(n))}</span></label>`).join('')}</div></div>
      <div class="form-actions"><button type="button" class="btn" data-tm="tcreate" data-tm-primary>${esc(T('Create table'))}</button></div></form>`);
  }
  function rowForm(id, preset) {
    S.preset = preset || null;
    const t = table(), cols = t.columns || [];
    const r = id ? S.rows.find(x => x.id === id) : null, d = (r && r.data) || {};
    const fields = cols.map(c => {
      if (!id && isStatus(c)) return '';
      let raw = d[c.id] == null ? '' : d[c.id]; const nm = 'c_' + c.id;
      if (c.type === 'person' && !id && raw === '') raw = myName();
      if (!id && S.preset && S.preset[c.id] != null) raw = S.preset[c.id];
      const v = esc(raw);
      if (c.type === 'checkbox') return `<label class="check"><input type="checkbox" name="${nm}" ${raw ? 'checked' : ''}> ${esc(D(c.label))}</label>`;
      const lab = esc(D(c.label)) + (c.type === 'money' ? ' (RM)' : '') + (c.required ? ' *' : '');
      let inp;
      const opts = c.type === 'person' ? peopleOpts(raw) : (c.options || []), chips = isPick(c) && opts.length > 0 && opts.length <= 4;
      if (chips) inp = `<div class="rep-pick tm-pick${opts.some(o => String(o).length > 14) ? ' tm-stack' : ''}" role="radiogroup">${opts.map(o => `<label><input type="radio" name="${nm}" value="${esc(o)}" data-chip="1" data-was="${o === raw ? '1' : ''}" ${o === raw ? 'checked' : ''}><span>${esc(D(o))}</span></label>`).join('')}</div>`;
      else if (isPick(c)) inp = `<select name="${nm}"><option value=""></option>${opts.map(o => `<option value="${esc(o)}" ${o === raw ? 'selected' : ''}>${esc(D(o))}</option>`).join('')}</select>`;
      else if (c.type === 'longtext') inp = `<textarea name="${nm}" rows="3">${v}</textarea>`;
      else inp = `<input name="${nm}" type="${isNum(c) ? 'number' : c.type === 'date' ? 'date' : 'text'}" ${c.type === 'number' ? 'step="any"' : c.type === 'money' ? 'step="0.01"' : ''} ${c.type === 'url' ? 'inputmode="url" placeholder="https://"' : ''} value="${v}">`;
      return chips ? `<div class="field"><span>${lab}</span>${inp}</div>` : `<label class="field"><span>${lab}</span>${inp}</label>`;
    }).join('');
    const note = !id && !can('approve') ? `<p class="muted">${esc(T('This goes to an approver first. It joins the table once approved.'))}</p>` : '';
    sheet(id ? 'Edit row' : can('approve') ? 'Add row' : 'New request', `<form id="tm-rowform" data-tmform>${fields}${note}<div class="form-actions"><button type="button" class="btn" data-tm="row-save" data-id="${esc(id || '')}" data-tm-primary>${esc(T('Save'))}</button>${id ? '' : `<button type="button" class="btn ghost" data-tm="row-save" data-id="" data-again="1">${esc(T('Save and add another'))}</button>`}</div></form>`);
  }
  function inviteForm() {
    sheet('Invite a colleague', `<form id="tm-inv" data-tmform>
      <label class="field"><span>${esc(T('Email'))}</span><input name="email" type="email" autocomplete="off"></label>
      <label class="field"><span>${esc(T('Job title'))}</span><input type="text" name="title" placeholder="${esc(T('e.g. Purchasing officer'))}"></label>
      <label class="field"><span>${esc(T('Role'))}</span><select name="role">${['member', 'manager', 'viewer'].map(r => `<option value="${r}">${esc(T(ROLE_LABEL[r]))}</option>`).join('')}</select></label>
      <p class="tm-rnote">${esc(T('They join after signing in to Stowhive with this email.'))}</p>
      <div class="form-actions"><button type="button" class="btn" data-tm="inv-send" data-tm-primary>${esc(T('Invite'))}</button></div></form>`);
  }
  function nameForm(act, attrs, val) {
    sheet('Your name', `<form id="tm-nform" data-tmform><label class="field"><span>${esc(T('Your name'))}</span><input type="text" name="dname" value="${esc(val == null ? shortName((me() || {}).email) : val)}"></label>
      <p class="tm-rnote">${esc(T('Colleagues will pick this name in the Requested By list.'))}</p>
      <div class="form-actions"><button type="button" class="btn" data-tm="${act}" ${attrs || ''} data-tm-primary>${esc(T(act === 'join-save' ? 'Join' : 'Save'))}</button></div></form>`);
  }
  function memberForm(mid) {
    const m = S.members.find(x => x.id === mid); if (!m) return;
    const perms = m.perms || {}, role = roleOf(perms);
    sheet('Edit member', `<form id="tm-mform" data-tmform data-id="${esc(m.id)}"><p><b>${esc(m.email)}</b></p>
      <label class="field"><span>${esc(T('Display name'))}</span><input type="text" name="dname" value="${esc(m.display_name || '')}"></label>
      <label class="field"><span>${esc(T('Job title'))}</span><input type="text" name="title" value="${esc(m.title || '')}"></label>
      <label class="field"><span>${esc(T('Role'))}</span><select name="role" data-tm-in="mrole">${['manager', 'member', 'viewer', 'custom'].map(r => `<option value="${r}" ${r === role ? 'selected' : ''}>${esc(T(ROLE_LABEL[r]))}</option>`).join('')}</select></label>
      <div class="tm-perm-grid">${PERMS.map(p => `<label class="tm-perm-item"><input type="checkbox" name="p_${p[0]}" data-tm-in="mperm" ${perms[p[0]] ? 'checked' : ''}><span><b>${esc(T(p[1]))}</b><small>${esc(T(p[2]))}</small></span></label>`).join('')}</div>
      <div class="form-actions"><button type="button" class="btn" data-tm="mem-save" data-tm-primary>${esc(T('Save'))}</button></div></form>`);
  }
  function rejectForm(id) {
    sheet('Reject request', `<form id="tm-rejform" data-tmform><label class="field"><span>${esc(T('Reason (optional)'))}</span><input type="text" name="note"></label>
      <div class="form-actions"><button type="button" class="btn danger" data-tm="req-no-save" data-id="${esc(id)}" data-tm-primary>${esc(T('Reject'))}</button></div></form>`);
  }

  /* ---------------- actions ---------------- */
  const A = {
    refresh: () => loadAll(),
    'pk-tab': el => { S.pk = el.dataset.k; render(); },
    'pick-open': () => { S.pick = true; S.swap = true; render(); },
    'tbl-edit': () => { S.etbl = true; render(); },
    'tbl-cancel': () => { const t = table(); if (t) { S.tname = t.name; S.tprefix = t.prefix || ''; } S.etbl = false; render(); },
    'grp-edit': () => { S.tab = 'setup'; S.colsFor = (table() || {}).id || null; S.egrp = true; render(); },
    'grp-cancel': () => { S.egrp = false; render(); },
    pf: el => { const n = el.dataset.k, i = S.pf.indexOf(n); if (i >= 0) S.pf.splice(i, 1); else S.pf.push(n); render(); },
    'flt-open': () => fltSheet(),
    'flt-clear': () => { S.flt = {}; closeSheet(); render(); },
    'sw-open': () => swSheet(),
    'sw-set': el => { S.sw = el.dataset.k; closeSheet(); render(); },
    'cal-nav': el => { const d = Number(el.dataset.d), now = new Date(), c = S.cal || { y: now.getFullYear(), m: now.getMonth() }; if (d === 0) S.cal = null; else { const x = new Date(c.y, c.m + d, 1); S.cal = { y: x.getFullYear(), m: x.getMonth() }; } render(); },
    'cal-day': el => { S.day = el.dataset.date; const v = $('#tm-view'); if (v) v.innerHTML = viewInner(); },
    'cal-open': el => run(async () => {
      const r = ((S.all || {}).rows || []).find(x => x.id === el.dataset.id); if (!r) return;
      const t = S.all.tables.find(x => x.id === r.table_id), keep = S.all;
      S.pick = false;
      if (t.id !== S.tid) {
        S.gid = t.group_id; S.tid = t.id; S.q = ''; S.pf = []; S.flt = {}; S.sw = '';
        await loadGroup(); S.all = keep;
      }
      render(); openCard(r.id);
    }),
    signin: () => { const b = $('[data-action="account"]'); if (b) b.click(); },
    stab: el => { S.tab = el.dataset.k; if (S.tab === 'setup') S.colsFor = null; render(); },
    mtab: el => { S.mtab = el.dataset.k; render(); },
    gsel: el => run(async () => { S.swap = true; S.pick = false; S.gid = el.dataset.id; S.tid = null; S.tab = 'data'; S.q = ''; S.pf = []; S.flt = {}; S.sw = ''; await loadGroup(); }),
    tsel: el => run(async () => { S.swap = true; S.tid = el.dataset.id; S.q = ''; S.pf = []; S.flt = {}; S.sw = ''; S.colsFor = null; await loadRows(); }),
    gnew: () => groupForm(),
    tnew: () => tableForm(),

    gcreate: () => run(async () => {
      const f = $('#tm-gform').elements, name = f.gname.value.trim(), title = f.title.value.trim(), dname = f.dname.value.trim(), u = me();
      if (!name) { toast(T('Give it a name first')); return; }
      if (!dname) { toast(T('Enter your name')); return; }
      const c = cl();
      const g = await q(c.from('sh_team_groups').insert({ name, owner_id: u.id }).select().single());
      const mrow = { group_id: g.id, user_id: u.id, email: u.email, display_name: dname, title, role: 'owner', perms: permObj(ALL), status: 'active' };
      try { await q(c.from('sh_team_members').insert(mrow)); }
      catch (e) { if (!/display_name/i.test((e && e.message) || '')) throw e; delete mrow.display_name; await q(c.from('sh_team_members').insert(mrow)); toast(T('Hive created, but the name was not saved. Run team-name.sql in Supabase.'), 6000); }
      const t = await q(c.from('sh_team_tables').insert({ group_id: g.id, name, columns: [] }).select().single());
      closeSheet();
      S.gid = g.id; S.tid = t.id; S.tab = 'setup'; S.pick = false;
      await loadAll();
    }),
    tcreate: () => run(async () => {
      const name = $('#tm-tform').elements.tname.value.trim();
      if (!name) { toast(T('Give it a name first')); return; }
      const tpl = TEMPLATES.find(x => x.id === ($('#tm-tform').querySelector('input[name="tpl"]:checked') || {}).value);
      const t = await q(cl().from('sh_team_tables').insert({ group_id: S.gid, name, columns: tpl ? buildCols(tpl) : [] }).select().single());
      closeSheet(); S.tid = t.id; S.tab = tpl ? 'data' : 'setup';
      await loadGroup();
    }),

    'row-new': el => { const g = gbCol((table() || {}).columns || []); rowForm('', el && el.dataset.k && g ? { [g.id]: el.dataset.k } : null); },
    'card': el => openCard(el.dataset.id),
    'cm-pick': el => {
      const ta = $('#tm-cmtext'); if (!ta) return;
      const pos = ta.selectionStart, before = ta.value.slice(0, pos), after = ta.value.slice(pos), m = before.match(/(^|\s)@([^\s@]*)$/); if (!m) return;
      const nm = el.dataset.name, head = before.slice(0, before.length - m[2].length - 1) + '@' + nm + ' ';
      ta.value = head + after; ta.focus(); ta.setSelectionRange(head.length, head.length);
      (S.cmPick = S.cmPick || {})[nm] = el.dataset.uid; const box = $('#tm-mmenu'); if (box) box.innerHTML = '';
    },
    'cm-post': el => run(async () => {
      const host = el.closest('#tm-cm'), ta = $('#tm-cmtext'), u = me(); if (!host || !ta || !u) return;
      const { body, mentions } = cmEncode(ta.value); if (!body) return;
      if (!canComment(host.dataset.gid)) { toast(T('Only the owner and approvers can comment.')); return; }
      const row = await q(cl().from('sh_team_comments').insert({ row_id: host.dataset.row, group_id: host.dataset.gid, author_id: u.id, author_name: myName(), body, mentions }).select().single());
      S.cm.list.push(row); S.cmPick = {}; cmMarkSeen([row.id]); cmRefresh(); toast(T('Comment posted'));
    }),
    'cm-edit': el => { const c = S.cm.list.find(x => x.id === el.dataset.id); if (!c) return; S.cmEdit = c.id; S.cmPick = {}; (c.mentions || []).forEach(id => { S.cmPick[cmNameOf(c.group_id, id)] = id; }); cmRefresh(); const ta = $('#tm-cmtext'); if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); } },
    'cm-cancel': () => { S.cmEdit = null; S.cmPick = {}; cmRefresh(); },
    'cm-save': el => run(async () => {
      const ta = $('#tm-cmtext'), c = S.cm.list.find(x => x.id === el.dataset.id); if (!ta || !c) return;
      const { body, mentions } = cmEncode(ta.value); if (!body) return;
      const row = await q(cl().from('sh_team_comments').update({ body, mentions, edited_at: new Date().toISOString() }).eq('id', c.id).select().single());
      Object.assign(c, row); S.cmEdit = null; S.cmPick = {}; cmRefresh(); toast(T('Saved'));
    }),
    'cm-del': el => run(async () => {
      if (!window.confirm(T('Delete this comment?'))) return;
      await q(cl().from('sh_team_comments').delete().eq('id', el.dataset.id));
      S.cm.list = S.cm.list.filter(x => x.id !== el.dataset.id); cmRefresh(); updateNavDots();
    }),
    'move': el => { closeSheet(); moveRow(el.dataset.id, el.dataset.k); },
    'view': el => { S.view = el.dataset.k; try { localStorage.setItem('stowhive.team.view', S.view); } catch (e) { /* ignore */ } render(); },
    'row-edit': el => rowForm(el.dataset.id),
    'row-save': el => run(async () => {
      const t = table(), cols = t.columns || [], form = $('#tm-rowform'), data = {}, u = me(), id = el.dataset.id;
      for (const c of cols) {
        if (!id && isStatus(c)) { data[c.id] = (S.preset && S.preset[c.id]) || (c.options || [])[0] || ''; continue; }
        const el = form.elements['c_' + c.id];
        const ck = form.querySelector('[name="c_' + c.id + '"]:checked');
        const v = c.type === 'checkbox' ? (el.checked ? '1' : '') : (isPick(c) && !(el && el.tagName === 'SELECT')) ? (ck ? ck.value : '') : el.value.trim();
        if (c.required && !v && c.type !== 'checkbox') { toast(T('Fill in: {name}', { name: c.label })); return; }
        if (isNum(c) && v && isNaN(Number(v))) { toast(T('Enter a number for: {name}', { name: c.label })); return; }
        data[c.id] = v;
      }
      if (id) await q(cl().from('sh_team_rows').update({ data }).eq('id', id));
      else await q(cl().from('sh_team_rows').insert({ table_id: t.id, group_id: S.gid, data, status: can('approve') ? 'approved' : 'pending', submitted_by: u.id, submitted_email: u.email }));
      closeSheet();
      toast(id ? T('Saved') : can('approve') ? T('Added') : T('Sent for approval'));
      await loadRows();
      if (el.dataset.again) rowForm('');
    }),
    'row-del': el => run(async () => {
      if (!window.confirm(T('Delete this row?'))) return;
      closeSheet();
      await q(cl().from('sh_team_rows').delete().eq('id', el.dataset.id));
      toast(T('Deleted')); await loadRows();
    }),
    'req-ok': el => run(async () => {
      await q(cl().from('sh_team_rows').update({ status: 'approved', reviewed_by_email: me().email, review_note: '' }).eq('id', el.dataset.id));
      toast(T('Approved')); await loadRows();
    }),
    'req-no': el => rejectForm(el.dataset.id),
    'req-no-save': el => run(async () => {
      const note = $('#tm-rejform').elements.note.value.trim();
      await q(cl().from('sh_team_rows').update({ status: 'rejected', reviewed_by_email: me().email, review_note: note }).eq('id', el.dataset.id));
      closeSheet(); toast(T('Rejected')); await loadRows();
    }),
    'req-del': el => run(async () => {
      await q(cl().from('sh_team_rows').delete().eq('id', el.dataset.id));
      toast(T('Deleted')); await loadRows();
    }),

    'inv-open': () => inviteForm(),
    'inv-send': () => run(async () => {
      const f = $('#tm-inv').elements, email = f.email.value.trim().toLowerCase();
      if (!/^\S+@\S+\.\S+$/.test(email)) { toast(T('Enter a valid email')); return; }
      if (S.members.some(m => m.group_id === S.gid && String(m.email).toLowerCase() === email)) { toast(T('This person is already in the hive')); return; }
      const role = f.role.value;
      await q(cl().from('sh_team_members').insert({ group_id: S.gid, email, title: f.title.value.trim(), role, perms: permObj(PRESETS[role]), status: 'invited' }));
      closeSheet(); toast(T('Invite sent'));
      S.members = await q(cl().from('sh_team_members').select('*').order('created_at'));
    }),
    'inv-ok': el => nameForm('join-save', `data-id="${esc(el.dataset.id)}" data-g="${esc(el.dataset.g)}"`),
    'join-save': el => run(async () => {
      const nm = $('#tm-nform').elements.dname.value.trim();
      if (!nm) { toast(T('Enter your name')); return; }
      await q(cl().rpc('sh_team_accept', { gid: el.dataset.g }));
      closeSheet();
      let ok = true;
      try { await setMyName(el.dataset.g, nm); } catch (e) { ok = false; }
      S.gid = el.dataset.g; S.tid = null; S.pick = false;
      await loadAll();
      toast(ok ? T('You joined the hive') : T('Joined, but the name was not saved. Run team-name.sql in Supabase.'), ok ? 2400 : 6000);
    }),
    'my-name': () => nameForm('name-save', '', myName()),
    'name-save': () => run(async () => {
      const nm = $('#tm-nform').elements.dname.value.trim();
      if (!nm) { toast(T('Enter your name')); return; }
      await setMyName(S.gid, nm);
      closeSheet(); toast(T('Saved'));
      S.members = await q(cl().from('sh_team_members').select('*').order('created_at'));
    }),
    'inv-no': el => run(async () => {
      await q(cl().from('sh_team_members').delete().eq('id', el.dataset.id));
      toast(T('Invite declined')); await loadAll();
    }),
    'mem-edit': el => memberForm(el.dataset.id),
    'mem-save': () => run(async () => {
      const form = $('#tm-mform'), f = form.elements, perms = {};
      ALL.forEach(k => { perms[k] = f['p_' + k].checked; });
      await q(cl().from('sh_team_members').update({ title: f.title.value.trim(), display_name: f.dname.value.trim(), role: roleOf(perms), perms }).eq('id', form.dataset.id));
      closeSheet(); toast(T('Saved'));
      S.members = await q(cl().from('sh_team_members').select('*').order('created_at'));
    }),
    'mem-del': el => run(async () => {
      if (!window.confirm(T('Remove this person from the hive?'))) return;
      const m = S.members.find(x => x.id === el.dataset.id), self = m && m.user_id === (me() || {}).id;
      await q(cl().from('sh_team_members').delete().eq('id', el.dataset.id));
      toast(self ? T('You left the hive') : T('Member removed'));
      await loadAll();
    }),

    'fld-add': () => fieldForm(-1),
    'fld-edit': el => fieldForm(Number(el.dataset.i)),
    'fld-move': el => run(async () => {
      const cols = cloneCols(), i = Number(el.dataset.i), j = i + Number(el.dataset.d);
      if (j < 0 || j >= cols.length) return;
      [cols[i], cols[j]] = [cols[j], cols[i]];
      await saveCols(cols);
    }),
    'fld-del': el => run(async () => {
      if (!window.confirm(T('Delete this cell? Existing requests keep their data, but it will no longer show.'))) return;
      const cols = cloneCols(); cols.splice(Number(el.dataset.i), 1);
      await saveCols(cols);
    }),
    'opt-add': () => {
      const list = $('#tm-optlist'); if (!list) return;
      list.insertAdjacentHTML('beforeend', optRow(''));
      const inputs = list.querySelectorAll('input[name="opt"]'); inputs[inputs.length - 1].focus();
    },
    'opt-del': el => { const r = el.closest('.tm-optrow'); if (r) r.remove(); },
    'field-save': () => run(async () => {
      const f = $('#tm-fform'), i = Number(f.dataset.i), cols = cloneCols();
      const label = f.elements.label.value.trim(), type = f.elements.ftype.value;
      if (!label) { toast(T('Every column needs a name')); return; }
      if (cols.some((c, j) => j !== i && c.label.trim().toLowerCase() === label.toLowerCase())) { toast(T('A cell with this name already exists')); return; }
      const opts = [], renames = [];
      f.querySelectorAll('input[name="opt"]').forEach(x => {
        const v = x.value.trim(); if (!v || opts.includes(v)) return;
        opts.push(v); if (x.dataset.orig && x.dataset.orig !== v) renames.push([x.dataset.orig, v]);
      });
      if (type === 'select' && !opts.length) { toast(T('Add at least one option')); return; }
      const field = { id: i >= 0 ? cols[i].id : newId(), label, type, required: f.elements.required.checked, options: type === 'select' ? opts : [], desc: f.elements.desc.value.trim() };
      if (i >= 0) { cols[i] = field; if (renames.length) await propagateRenames(field.id, renames); } else cols.push(field);
      closeSheet(); await saveCols(cols);
    }),
    'col-preset': el => run(async () => {
      const p = PRESET_COLS[+el.dataset.i], cols = cloneCols();
      cols.push({ id: newId(), label: T(p.k), type: p.type, required: !!p.required, options: (p.options || []).map(o => T(o)) });
      await saveCols(cols);
    }),
    'col-template': el => run(async () => {
      const tpl = TEMPLATES.find(x => x.id === el.dataset.id); if (!tpl) return;
      const cols = cloneCols(), has = cols.some(isStatus);
      buildCols(tpl).forEach(c => { if (!(has && isStatus(c))) cols.push(c); });
      await saveCols(cols);
    }),
    'tname-save': () => run(async () => {
      if (!S.tname.trim()) { toast(T('Give it a name first')); return; }
      const name = S.tname.trim(), prefix = S.tprefix.trim().toUpperCase() || null;
      try { await q(cl().from('sh_team_tables').update({ name, prefix }).eq('id', S.tid)); }
      catch (e) {
        if (!/prefix/i.test((e && e.message) || '')) throw e;
        await q(cl().from('sh_team_tables').update({ name }).eq('id', S.tid));
        toast(T('Saved, but the prefix was not saved. Run team-numbers.sql in Supabase.'), 6000); S.etbl = false; await loadGroup(); return;
      }
      toast(T('Saved')); S.etbl = false; await loadGroup();
    }),
    'bcol-add': () => nameSheet('Add column', 'Column name', '', 'bcol-add-save'),
    'bcol-add-save': () => run(async () => {
      const nm = $('#tm-nmform').elements.nm.value.trim(); if (!nm) { toast(T('Give it a name first')); return; }
      const cols = cloneCols(), g = gbCol(cols); if (!g || g.type !== 'select') return;
      if ((g.options || []).includes(nm)) { toast(T('Already exists')); return; }
      g.options = [...(g.options || []), nm]; closeSheet(); await saveCols(cols);
    }),
    'bcol-menu': el => sheet(el.dataset.k, `<div class="tm-moverow tm-colacts">
      ${btn('bcol-rename', 'Rename', 'small ghost', `data-k="${esc(el.dataset.k)}"`)}
      ${btn('bcol-move', 'Move left', 'small ghost', `data-k="${esc(el.dataset.k)}" data-d="-1"`)}
      ${btn('bcol-move', 'Move right', 'small ghost', `data-k="${esc(el.dataset.k)}" data-d="1"`)}
      ${btn('bcol-del', 'Delete', 'small danger', `data-k="${esc(el.dataset.k)}"`)}</div>`),
    'bcol-rename': el => nameSheet('Rename column', 'Column name', el.dataset.k, 'bcol-rename-save', `data-k="${esc(el.dataset.k)}"`),
    'bcol-rename-save': el => run(async () => {
      const nm = $('#tm-nmform').elements.nm.value.trim(), old = el.dataset.k; if (!nm) { toast(T('Give it a name first')); return; }
      const cols = cloneCols(), g = gbCol(cols); if (!g) return;
      const idx = (g.options || []).indexOf(old); if (idx < 0) return;
      if (nm !== old && g.options.includes(nm)) { toast(T('Already exists')); return; }
      g.options[idx] = nm; closeSheet();
      if (nm !== old) await propagateRenames(g.id, [[old, nm]]);
      await saveCols(cols);
    }),
    'bcol-move': el => run(async () => {
      const cols = cloneCols(), g = gbCol(cols); if (!g) return;
      const i = (g.options || []).indexOf(el.dataset.k), j = i + Number(el.dataset.d);
      if (i < 0 || j < 0 || j >= g.options.length) { closeSheet(); return; }
      [g.options[i], g.options[j]] = [g.options[j], g.options[i]]; closeSheet(); await saveCols(cols);
    }),
    'bcol-del': el => run(async () => {
      if (!window.confirm(T('Delete this column? Its cards move to "No value".'))) return;
      const cols = cloneCols(), g = gbCol(cols); if (!g) return;
      g.options = (g.options || []).filter(o => o !== el.dataset.k); closeSheet(); await saveCols(cols);
    }),
    'tbl-del': () => run(async () => {
      if (!window.confirm(T('Delete this table and all its rows?'))) return;
      await q(cl().from('sh_team_tables').delete().eq('id', S.tid));
      toast(T('Deleted')); S.tid = null; await loadGroup();
    }),
    'group-save': () => run(async () => {
      const name = $('#tm-gname').value.trim();
      if (!name) { toast(T('Give it a name first')); return; }
      await q(cl().from('sh_team_groups').update({ name }).eq('id', S.gid));
      toast(T('Saved')); S.egrp = false; await loadAll();
    }),
    'group-del': () => run(async () => {
      if (!window.confirm(T('Delete this hive and everything in it?'))) return;
      await q(cl().from('sh_team_groups').delete().eq('id', S.gid));
      toast(T('Deleted')); S.pick = true; S.gid = null; S.tid = null; await loadAll();
    })
  };

  function onClick(e) {
    const el = e.target.closest('[data-tm]');
    if (!el || el.disabled) return;
    if (S.pre && !(window.SHCloud && window.SHCloud.user)) return; /* cached copy is showing; login is still being restored */
    if (el.dataset.tm === 'card' && e.target.closest('a[href]')) return;
    const f = A[el.dataset.tm];
    if (f) { e.preventDefault(); f(el); }
  }

  const IN = {
    tpl: el => { const inp = el.closest('form').elements.tname, t = TEMPLATES.find(x => x.id === el.value); if (!inp.value.trim() || TEMPLATES.some(x => x.name === inp.value.trim())) inp.value = t ? t.name : ''; },
    flt: el => { const id = el.dataset.c, set = new Set(S.flt[id] || []); if (el.checked) set.add(el.value); else set.delete(el.value); S.flt[id] = [...set]; render(); },
    q: el => { S.q = el.value; const v = $('#tm-view'); if (v) v.innerHTML = viewInner(); },
    fq: el => { S.fq = el.value; const v = $('#tm-flist'); if (v) v.innerHTML = fieldsTable(); },
    ft: el => { S.ft = el.value; const v = $('#tm-flist'); if (v) v.innerHTML = fieldsTable(); },
    ftype: el => { const b = $('#tm-optbox'); if (b) b.classList.toggle('hidden', el.value !== 'select'); },
    gb: el => { S.gb = el.value; const v = $('#tm-view'); if (v) v.innerHTML = viewInner(); },
    cmtext: el => cmMenu(el),
    hq: el => { S.hq = el.value; const v = $('#tm-pklist'); if (v) v.innerHTML = pickGrid(); },
    tname: el => { S.tname = el.value; },
    tprefix: el => { S.tprefix = el.value.replace(/[^A-Za-z0-9]/g, ''); if (el.value !== S.tprefix) el.value = S.tprefix; },
    mq: el => { S.mq = el.value; const v = $('#tm-mlist'); if (v) v.innerHTML = memTable(); },
    mrf: el => { S.mrf = el.value; const v = $('#tm-mlist'); if (v) v.innerHTML = memTable(); },
    mroleq: el => {
      const id = el.dataset.id, role = el.value;
      if (role === 'custom') { render(); memberForm(id); return; }
      run(async () => {
        await q(cl().from('sh_team_members').update({ role, perms: permObj(PRESETS[role]) }).eq('id', id));
        toast(T('Saved'));
        S.members = await q(cl().from('sh_team_members').select('*').order('created_at'));
      });
    },
    clabel: el => { S.cols[+el.dataset.i].label = el.value; },
    creq: el => { S.cols[+el.dataset.i].required = el.checked; },
    ctype: el => {
      const c = S.cols[+el.dataset.i]; c.type = el.value;
      const box = el.closest('.tm-col-item').querySelector('.tm-c-opts');
      if (box) box.classList.toggle('hidden', c.type !== 'select');
    },
    copts: el => { S.cols[+el.dataset.i].options = el.value.split(',').map(s => s.trim()).filter(Boolean); },
    mrole: el => {
      if (el.value === 'custom') return;
      const on = permObj(PRESETS[el.value]), form = el.closest('form');
      ALL.forEach(k => { form.elements['p_' + k].checked = on[k]; });
    },
    mperm: el => {
      const form = el.closest('form'), perms = {};
      ALL.forEach(k => { perms[k] = form.elements['p_' + k].checked; });
      form.elements.role.value = roleOf(perms);
    }
  };
  function onInput(e) {
    const el = e.target.closest ? e.target.closest('[data-tm-in]') : null;
    if (el && IN[el.dataset.tmIn]) IN[el.dataset.tmIn](el);
  }

  /* ---------------- boot ---------------- */
  function enter() {
    const u = me();
    if (!u) { if (S.uid) { S.uid = null; resetState(); } render(); return; }
    if (S.uid !== u.id) { S.uid = u.id; resetState(); }
    if (!S.loaded || Date.now() - S.loaded > 30000) loadAll(); else render();
  }
  function boot() {
    const root = $('#team'); if (!root) return;
    root.addEventListener('click', onClick);
    let inTeam = document.body.dataset.tab === 'team'; if (inTeam) { S.pick = true; S.hq = ''; }
    { const bar = document.querySelector('.top-bar'), right = bar && bar.querySelector('.top-right');
      if (bar && !$('#tm-top-title')) { const h = document.createElement('div'); h.id = 'tm-top-title'; h.className = 'tm-top-title'; h.textContent = T('Office Team'); bar.insertBefore(h, right || null); } }
    hydrate();
    const teamBtn = document.querySelector('.nav-btn[data-tab="team"]');
    if (teamBtn) teamBtn.addEventListener('click', () => { if (document.body.dataset.tab === 'team' && !S.pick && me()) { S.pick = true; S.hq = ''; S.swap = true; render(); } });
    const ns = $('#nav-spaces');
    if (ns) ns.addEventListener('click', e => {
      const b = e.target.closest('[data-ns]'); if (!b) return;
      if (S.pre && !(window.SHCloud && window.SHCloud.user)) return;
      const id = b.dataset.ns, tb = document.querySelector('.nav-btn[data-tab="team"]');
      if (document.body.dataset.tab !== 'team' && tb) tb.click();
      if (id === '__new') groupForm();
      else if (id !== S.gid) A.gsel({ dataset: { id } });
      else { S.tab = 'data'; S.pick = false; render(); }
    });
    try { const v = localStorage.getItem('stowhive.team.view'); if (['list', 'board', 'summary', 'calendar'].includes(v)) S.view = v; } catch (e) { /* ignore */ }
    const zone = e => (e.target && e.target.closest ? e.target.closest('.tm-bcol[data-k]') : null);
    root.addEventListener('dragstart', e => {
      const c = e.target && e.target.closest ? e.target.closest('.tm-card') : null; if (!c) return;
      dragId = c.dataset.id; e.dataTransfer.effectAllowed = 'move';
      try { e.dataTransfer.setData('text/plain', dragId); } catch (x) { /* ignore */ }
      c.classList.add('drag');
    });
    root.addEventListener('dragend', () => { dragId = null; root.querySelectorAll('.drag,.over').forEach(x => x.classList.remove('drag', 'over')); });
    root.addEventListener('dragover', e => {
      const z = zone(e); if (!z || !dragId) return;
      e.preventDefault();
      root.querySelectorAll('.tm-bcol.over').forEach(x => { if (x !== z) x.classList.remove('over'); });
      z.classList.add('over');
    });
    root.addEventListener('drop', e => {
      const z = zone(e); if (!z || !dragId) return;
      e.preventDefault(); const id = dragId; dragId = null; moveRow(id, z.dataset.k);
    });
    $('#modal-root').addEventListener('click', onClick);
    $('#modal-root').addEventListener('click', e => {
      const el = e.target;
      if (!el.matches || !el.matches('input[data-chip]')) return;
      const form = el.closest('form');
      if (el.dataset.was === '1') { el.checked = false; el.dataset.was = ''; return; }
      form.querySelectorAll('input[data-chip]').forEach(x => { if (x.name === el.name) x.dataset.was = ''; });
      el.dataset.was = '1';
    });
    document.addEventListener('input', onInput);
    document.addEventListener('click', e => document.querySelectorAll('.tm-menu[open]').forEach(d => { if (!d.contains(e.target)) d.removeAttribute('open'); }));
    $('#modal-root').addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target && e.target.name === 'opt') { e.preventDefault(); A['opt-add'](); }
    });
    document.addEventListener('submit', e => {
      if (e.target.dataset && e.target.dataset.tmform !== undefined) {
        e.preventDefault();
        const b = e.target.querySelector('[data-tm-primary]'); if (b) b.click();
      }
    });
    window.addEventListener('stowhive:auth', () => { const wasPre = !!S.pre; S.pre = null; const u = me(); if (!u) { try { localStorage.removeItem(CK); } catch (e) { /* ignore */ } S.uid = null; resetState(); render(); renderNav(); return; } if (document.body.dataset.tab === 'team') { if (wasPre && S.uid === u.id) { S.loaded = 1; } enter(); } else if (S.uid !== u.id) { S.uid = u.id; resetState(); loadAll(); } else { renderNav(); if (wasPre) loadAll(); } });
    new MutationObserver(() => { if (document.body.dataset.tab === 'team') { if (!inTeam) { S.pick = true; S.pk = 'hives'; S.hq = ''; S.swap = true; } inTeam = true; enter(); } else { inTeam = false; renderNav(); } }).observe(document.body, { attributes: true, attributeFilter: ['data-tab'] });
    if (window.L && window.L.onChange) window.L.onChange(() => { if (document.body.dataset.tab === 'team') render(); });
    if (document.body.dataset.tab === 'team') enter();
    else if (me()) { S.uid = me().id; loadAll(); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();