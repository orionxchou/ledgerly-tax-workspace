const STORAGE_KEY = "ledgerly-workspace-v1";
const GUIDANCE_CACHE_KEY = "ledgerly-uk-guidance-v1";
const GUIDANCE_CACHE_MAX_AGE = 12 * 60 * 60 * 1000;
const formTranslations = {
  description: { zh: "說明", es: "Descripción" },
  amount: { zh: "金額", es: "Importe" },
  type: { zh: "類型", es: "Tipo" },
  category: { zh: "類別", es: "Categoría" },
  date: { zh: "日期", es: "Fecha" },
  note: { zh: "備註（選填）", es: "Nota (opcional)" },
  businessName: { zh: "商家／工作室名稱", es: "Nombre del negocio" },
  clientName: { zh: "客戶名稱", es: "Nombre del cliente" },
  workDescription: { zh: "工作內容", es: "Descripción del trabajo" },
  taxVat: { zh: "稅金／VAT（％）", es: "Impuesto / IVA (%)" },
  invoiceDate: { zh: "發票日期", es: "Fecha de factura" },
  invoiceNumber: { zh: "發票編號", es: "Número de factura" },
  paymentNote: { zh: "付款備註", es: "Nota de pago" },
  country: { zh: "國家", es: "País" },
  state: { zh: "州", es: "Estado" },
  ukRegion: { zh: "英國稅務地區", es: "Región fiscal del Reino Unido" },
  businessStructure: { zh: "業務形式", es: "Estructura del negocio" },
  planningRate: { zh: "預留比例（自行估算）", es: "Porcentaje estimado para apartar" },
  yourName: { zh: "姓名", es: "Tu nombre" },
  businessType: { zh: "行業類型", es: "Tipo de actividad" },
  customIndustry: { zh: "描述你的工作", es: "Describe tu actividad" },
  homeCurrency: { zh: "使用貨幣", es: "Moneda del espacio" },
  customPrompt: { zh: "新增你要追蹤的問題或紀錄項目", es: "Añade una pregunta o registro que quieras seguir" },
  grossIncome: { zh: "營業總收入", es: "Ingresos brutos del negocio" },
  businessExpenses: { zh: "已記錄的業務支出", es: "Gastos del negocio registrados" },
  netProfit: { zh: "淨利潤（草稿）", es: "Beneficio neto (borrador)" },
  localConventions: {
    zh: "英國：GBP (£)、HMRC／Self Assessment／VAT；稅年為 4 月 6 日至翌年 4 月 5 日，日期採日／月／年。美國：USD ($)、IRS／州申報／Sales Tax；此原型使用日曆年。幣別切換不會換算金額。",
    es: "Reino Unido: GBP (£), HMRC / Self Assessment / VAT; el año fiscal va del 6 de abril al 5 de abril siguiente y las fechas usan día/mes/año. EE. UU.: USD ($), IRS / declaración estatal / Sales Tax; este prototipo usa el año natural. Cambiar la moneda no convierte los importes.",
  },
  stateIncomeCheck: { zh: "確認居民／非居民的州所得稅申報規則與當年度表格。", es: "Comprueba las reglas de declaración estatal y los formularios del año para residentes y no residentes." },
  stateSalesCheck: { zh: "若銷售應稅商品或服務，確認州與地方銷售／使用稅的登記及申報要求。", es: "Si vendes bienes o servicios gravables, comprueba el registro y las declaraciones del impuesto estatal y local sobre ventas/uso." },
  stateEstimatedCheck: { zh: "確認本稅年的州預估稅款要求與到期日。", es: "Comprueba los requisitos y vencimientos de los pagos estatales estimados de este año fiscal." },
  stateNexusCheck: { zh: "檢視工作、居住、客戶、員工、存貨或其他營業據點所在州。", es: "Revisa los estados donde trabajaste, viviste, tuviste clientes, empleados, inventario u otra presencia comercial." },
  stateLocalCheck: { zh: "確認適用的市／郡營業許可、地方稅與雇主義務。", es: "Comprueba las licencias municipales o del condado, los impuestos locales y las obligaciones patronales aplicables." },
};
const optionTranslations = {
  "United States": { zh: "美國", es: "Estados Unidos" },
  "United Kingdom": { zh: "英國", es: "Reino Unido" },
  England: { zh: "英格蘭", es: "Inglaterra" },
  Wales: { zh: "威爾斯", es: "Gales" },
  Scotland: { zh: "蘇格蘭", es: "Escocia" },
  "Northern Ireland": { zh: "北愛爾蘭", es: "Irlanda del Norte" },
  Income: { zh: "收入", es: "Ingreso" },
  Expense: { zh: "支出", es: "Gasto" },
  "Sole proprietor / self-employed": { zh: "獨資／自僱", es: "Autónomo/a" },
  "Sole trader": { zh: "個體經營者", es: "Trabajador/a por cuenta propia" },
  "Business partnership": { zh: "合夥業務", es: "Sociedad colectiva" },
  "Limited liability partnership (LLP)": { zh: "有限責任合夥（LLP）", es: "Sociedad de responsabilidad limitada (LLP)" },
  "Limited company": { zh: "有限公司", es: "Sociedad limitada" },
  Corporation: { zh: "公司", es: "Corporación" },
  "Single-member LLC": { zh: "單一成員有限責任公司", es: "Sociedad LLC unipersonal" },
  Partnership: { zh: "合夥企業", es: "Sociedad colectiva" },
  "Limited company / corporation": { zh: "有限公司／公司", es: "Sociedad limitada / corporación" },
  "Creative / consulting": { zh: "創意／顧問服務", es: "Creatividad / consultoría" },
  "Baking & food sales": { zh: "烘焙與食品銷售", es: "Repostería y venta de alimentos" },
  "Rideshare & delivery driving": { zh: "共乘與外送駕駛", es: "Conducción para viajes y reparto" },
  "Trades (plumbing, electrical, construction)": { zh: "技術工種（水電、電氣、建築）", es: "Oficios (fontanería, electricidad, construcción)" },
  "Dog walking & pet care": { zh: "遛狗與寵物照護", es: "Paseo de perros y cuidado de mascotas" },
  "Massage & wellness": { zh: "按摩與健康服務", es: "Masajes y bienestar" },
  "Companionship & personal services": { zh: "陪伴與個人服務", es: "Acompañamiento y servicios personales" },
  "Influencer & content creator": { zh: "網紅與內容創作者", es: "Influencer y creador/a de contenido" },
  "Other / custom": { zh: "其他／自訂", es: "Otro / personalizado" },
  "USD · US Dollar": { zh: "美元", es: "Dólar estadounidense" },
  "GBP · British Pound": { zh: "英鎊", es: "Libra esterlina" },
  "Client work": { zh: "客戶工作", es: "Trabajo para clientes" },
  "Product sales": { zh: "商品銷售", es: "Venta de productos" },
  "Other income": { zh: "其他收入", es: "Otros ingresos" },
  Software: { zh: "軟體", es: "Software" },
  Travel: { zh: "交通差旅", es: "Viajes" },
  Supplies: { zh: "用品耗材", es: "Suministros" },
  Marketing: { zh: "行銷", es: "Marketing" },
  "Professional fees": { zh: "專業服務費", es: "Honorarios profesionales" },
  "Rent & utilities": { zh: "租金與水電", es: "Alquiler y servicios" },
  "Other expense": { zh: "其他支出", es: "Otros gastos" },
};
const placeholderTranslations = {
  "e.g. Brand identity project": { zh: "例如：品牌識別設計專案", es: "p. ej., proyecto de identidad de marca" },
  "Add a note": { zh: "新增備註", es: "Añadir una nota" },
  "e.g. Fieldwork Studio": { zh: "例如：Fieldwork 工作室", es: "p. ej., Estudio Fieldwork" },
  "e.g. Morgan Lee": { zh: "例如：Morgan Lee", es: "p. ej., Morgan Lee" },
  "e.g. Website design — final milestone": { zh: "例如：網站設計－最後一期款項", es: "p. ej., diseño web — último hito" },
  "INV-001": { zh: "例如：INV-001", es: "p. ej., INV-001" },
  "e.g. Thank you — due within 14 days": { zh: "例如：謝謝惠顧－請於 14 天內付款", es: "p. ej., gracias — pago en 14 días" },
  "e.g. Mobile bicycle repair": { zh: "例如：到府自行車維修", es: "p. ej., reparación móvil de bicicletas" },
  "e.g. Track travel between client visits": { zh: "例如：記錄客戶拜訪間的交通", es: "p. ej., registrar desplazamientos entre visitas" },
};
const industryPromptTranslations = {
  "Keep client invoices and platform fees tied to projects.": ["將客戶發票與平台費用對應到各個專案。", "Asocia las facturas de clientes y las comisiones de plataformas con cada proyecto."],
  "Record software, equipment and subcontractor bills separately.": ["分開記錄軟體、設備與分包商費用。", "Registra por separado el software, los equipos y las facturas de subcontratistas."],
  "Note business and personal use where an item is shared.": ["若物品同時供工作與個人使用，請記錄用途比例。", "Anota el uso profesional y personal cuando compartas un artículo."],
  "Keep ingredient and packaging invoices with supplier and date details.": ["保留食材與包裝發票，並記下供應商和日期。", "Guarda las facturas de ingredientes y envases con el proveedor y la fecha."],
  "Record equipment purchases and repairs separately from small supplies.": ["將設備購置與維修費用和小額耗材分開記錄。", "Registra las compras y reparaciones de equipos por separado de los suministros pequeños."],
  "Track stock and waste consistently; ask an adviser how they should be treated.": ["持續記錄存貨與耗損；其稅務處理請向專業人士確認。", "Registra el inventario y las mermas de forma constante; consulta su tratamiento fiscal con un asesor."],
  "Download platform payout statements and reconcile fees and refunds.": ["下載平台撥款明細，核對費用與退款。", "Descarga los extractos de pagos de la plataforma y concilia comisiones y reembolsos."],
  "Keep a dated mileage log and separate business from personal vehicle use.": ["記錄日期與行駛里程，並區分工作與私人用車。", "Lleva un registro fechado del kilometraje y separa el uso profesional del personal."],
  "Retain insurance, finance, fuel or charging, and repair records.": ["保留保險、車貸、燃油／充電與維修紀錄。", "Conserva los registros del seguro, financiación, combustible o carga y reparaciones."],
  "Link materials and supplier invoices to the job, customer, and date.": ["將材料及供應商發票連結到工程、客戶與日期。", "Asocia los materiales y facturas de proveedores con el trabajo, cliente y fecha."],
  "Record tools and equipment separately from consumables.": ["將工具、設備與消耗品分開記錄。", "Registra las herramientas y equipos por separado de los consumibles."],
  "Keep vehicle, insurance, protective equipment, and training records together.": ["集中保存車輛、保險、防護裝備與訓練紀錄。", "Guarda juntos los registros del vehículo, seguro, equipo de protección y formación."],
  "Log travel mileage and link trips to client visits.": ["記錄工作里程，並連結到客戶拜訪紀錄。", "Registra el kilometraje profesional y vincula los trayectos con las visitas a clientes."],
  "Keep platform fees, insurance, and pet-care supply receipts.": ["保留平台費、保險與寵物照護用品收據。", "Conserva los recibos de comisiones de plataforma, seguros y suministros para mascotas."],
  "Record recurring bookings, cancellations, and refunds with dates.": ["記錄定期預約、取消與退款日期。", "Anota las fechas de reservas recurrentes, cancelaciones y reembolsos."],
  "Keep room hire, laundry, oils, consumables, training, and insurance invoices.": ["保留場地租用、洗滌、精油、耗材、訓練與保險發票。", "Conserva las facturas del alquiler de sala, lavandería, aceites, consumibles, formación y seguro."],
  "Separate service income from any product sales.": ["將服務收入與商品銷售分開記錄。", "Separa los ingresos por servicios de las ventas de productos."],
  "Check the VAT treatment of your services and products with HMRC or an adviser.": ["請向 HMRC 或專業人士確認服務與商品的 VAT 處理方式。", "Consulta con HMRC o un asesor el tratamiento del IVA de tus servicios y productos."],
  "Keep dated records of service income, platform fees, and refunds.": ["記錄服務收入、平台費用與退款日期。", "Lleva registros fechados de ingresos por servicios, comisiones y reembolsos."],
  "Record business travel with trip purpose and mileage.": ["記錄商務行程目的與里程。", "Registra el motivo del viaje profesional y el kilometraje."],
  "Avoid putting clients' sensitive personal details in tax notes.": ["請勿在稅務備註中記錄客戶的敏感個人資料。", "No incluyas datos personales sensibles de clientes en las notas fiscales."],
  "Reconcile sponsorship and affiliate income with platform statements.": ["依平台明細核對贊助與聯盟行銷收入。", "Concilia los ingresos por patrocinios y afiliación con los extractos de las plataformas."],
  "Record gifted or non-cash items separately and check their treatment.": ["分開記錄贈品或非現金收入，並確認其處理方式。", "Registra por separado los regalos o pagos en especie y consulta su tratamiento."],
  "Separate equipment and software costs from personal use.": ["區分設備、軟體支出中的工作用途與私人用途。", "Separa el uso profesional y personal de los gastos de equipos y software."],
  "Add a question below when your work has a special recordkeeping need.": ["若你的工作有特殊紀錄需求，可在下方新增問題。", "Añade abajo cualquier pregunta especial sobre los registros de tu actividad."],
};
const industryPrompts = {
  creative: [
    "Keep client invoices and platform fees tied to projects.",
    "Record software, equipment and subcontractor bills separately.",
    "Note business and personal use where an item is shared.",
  ],
  bakery: [
    "Keep ingredient and packaging invoices with supplier and date details.",
    "Record equipment purchases and repairs separately from small supplies.",
    "Track stock and waste consistently; ask an adviser how they should be treated.",
  ],
  driver: [
    "Download platform payout statements and reconcile fees and refunds.",
    "Keep a dated mileage log and separate business from personal vehicle use.",
    "Retain insurance, finance, fuel or charging, and repair records.",
  ],
  trades: [
    "Link materials and supplier invoices to the job, customer, and date.",
    "Record tools and equipment separately from consumables.",
    "Keep vehicle, insurance, protective equipment, and training records together.",
  ],
  "pet-care": [
    "Log travel mileage and link trips to client visits.",
    "Keep platform fees, insurance, and pet-care supply receipts.",
    "Record recurring bookings, cancellations, and refunds with dates.",
  ],
  wellness: [
    "Keep room hire, laundry, oils, consumables, training, and insurance invoices.",
    "Separate service income from any product sales.",
    "Check the VAT treatment of your services and products with HMRC or an adviser.",
  ],
  companionship: [
    "Keep dated records of service income, platform fees, and refunds.",
    "Record business travel with trip purpose and mileage.",
    "Avoid putting clients' sensitive personal details in tax notes.",
  ],
  creator: [
    "Reconcile sponsorship and affiliate income with platform statements.",
    "Record gifted or non-cash items separately and check their treatment.",
    "Separate equipment and software costs from personal use.",
  ],
  other: [
    "Keep invoices and receipts linked to the work and date.",
    "Separate business and personal spending where an item is shared.",
    "Add a question below when your work has a special recordkeeping need.",
  ],
};
const states = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho",
  "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana",
  "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota",
  "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada",
  "New Hampshire", "New Jersey", "New Mexico", "New York",
  "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon",
  "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota",
  "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
  "West Virginia", "Wisconsin", "Wyoming", "District of Columbia",
];
const stateAbbreviations = {
  Alabama: "AL", Alaska: "AK", Arizona: "AZ", Arkansas: "AR", California: "CA",
  Colorado: "CO", Connecticut: "CT", Delaware: "DE", Florida: "FL", Georgia: "GA",
  Hawaii: "HI", Idaho: "ID", Illinois: "IL", Indiana: "IN", Iowa: "IA",
  Kansas: "KS", Kentucky: "KY", Louisiana: "LA", Maine: "ME", Maryland: "MD",
  Massachusetts: "MA", Michigan: "MI", Minnesota: "MN", Mississippi: "MS",
  Missouri: "MO", Montana: "MT", Nebraska: "NE", Nevada: "NV",
  "New Hampshire": "NH", "New Jersey": "NJ", "New Mexico": "NM", "New York": "NY",
  "North Carolina": "NC", "North Dakota": "ND", Ohio: "OH", Oklahoma: "OK",
  Oregon: "OR", Pennsylvania: "PA", "Rhode Island": "RI", "South Carolina": "SC",
  "South Dakota": "SD", Tennessee: "TN", Texas: "TX", Utah: "UT", Vermont: "VT",
  Virginia: "VA", Washington: "WA", "West Virginia": "WV", Wisconsin: "WI",
  Wyoming: "WY", "District of Columbia": "DC",
};
const usStateChecks = [
  ["income-tax", "Check resident/nonresident state income-tax filing rules and current-year forms.", "stateIncomeCheck"],
  ["sales-tax", "If selling taxable goods or services, check state and local sales/use-tax registration and filing.", "stateSalesCheck"],
  ["estimated-tax", "Check state estimated-payment requirements and due dates for this tax year.", "stateEstimatedCheck"],
  ["nexus", "Review where you worked, lived, had clients, employees, inventory, or other business presence.", "stateNexusCheck"],
  ["local-rules", "Check applicable city/county licenses, local taxes, and employer obligations.", "stateLocalCheck"],
];
const categories = {
  income: ["Client work", "Product sales", "Other income"],
  expense: ["Software", "Travel", "Supplies", "Marketing", "Professional fees", "Rent & utilities", "Other expense"],
};
const sampleTransactions = [
  { id: "sample-1", description: "Brand identity project", amount: 4850, type: "income", category: "Client work", date: "2025-12-09", note: "Northstar Coffee" },
  { id: "sample-2", description: "Design software subscription", amount: 59, type: "expense", category: "Software", date: "2025-12-07", note: "Monthly plan" },
  { id: "sample-3", description: "Website redesign milestone", amount: 3200, type: "income", category: "Client work", date: "2025-12-03", note: "Field & Form" },
  { id: "sample-4", description: "Client workshop travel", amount: 184.5, type: "expense", category: "Travel", date: "2025-11-28", note: "Train + local transit" },
  { id: "sample-5", description: "Packaging consultation", amount: 1850, type: "income", category: "Client work", date: "2025-11-21", note: "Juniper Goods" },
  { id: "sample-6", description: "Studio materials", amount: 126.75, type: "expense", category: "Supplies", date: "2025-11-17", note: "Paper and print samples" },
];
const sampleReceipts = [
  { id: "sample-r1", number: "INV-024", client: "Northstar Coffee", item: "Brand identity project", amount: 4850, date: "2025-12-09" },
  { id: "sample-r2", number: "INV-023", client: "Field & Form", item: "Website redesign milestone", amount: 3200, date: "2025-12-03" },
];

const defaultState = () => ({
  transactions: structuredClone(sampleTransactions),
  receipts: structuredClone(sampleReceipts),
  profile: { name: "Jamie Doe", business: "Fieldwork Studio", type: "Creative / consulting", industry: "creative", customIndustry: "", customIssues: [], promptChecks: {} },
  preferences: { country: "UK", usRegion: "California", ukRegion: "England", entity: "sole", rate: 25, currency: "GBP", showChinese: false, showSpanish: false },
  logo: "",
  demoMode: true,
});

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return defaultState();
    const parsed = JSON.parse(saved);
    const defaults = defaultState();
    return {
      ...defaults,
      ...parsed,
      transactions: Array.isArray(parsed.transactions) ? parsed.transactions : defaults.transactions,
      receipts: Array.isArray(parsed.receipts) ? parsed.receipts : defaults.receipts,
      profile: { ...defaults.profile, ...parsed.profile },
      preferences: { ...defaults.preferences, ...parsed.preferences },
    };
  } catch {
    return defaultState();
  }
}

let state = loadState();
let toastTimer;
let guidanceRequestGeneration = 0;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const amountOf = (value) => Number.isFinite(Number(value)) ? Number(value) : 0;
const currency = () => state.preferences.currency || (state.preferences.country === "UK" ? "GBP" : "USD");

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    $("#settingsTransactionCount").textContent = `${state.transactions.length} records`;
    return true;
  } catch (error) {
    showToast(error?.name === "QuotaExceededError"
      ? "Browser storage is full. Remove the logo or clear old records, then try again."
      : "Could not save your changes in this browser.");
    return false;
  }
}

function formatMoney(value, digits = 0) {
  const locale = state.preferences.country === "UK" ? "en-GB" : "en-US";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency(),
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(amountOf(value));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function currentYear() {
  return $("#taxYear").value;
}

function taxYearLabel() {
  const year = Number(currentYear());
  return state.preferences.country === "UK"
    ? `${year}–${String(year + 1).slice(-2)}`
    : String(year);
}

function taxYearFileSuffix() {
  return taxYearLabel().replace("–", "-");
}

function yearTransactions() {
  const year = Number(currentYear());
  if (state.preferences.country === "UK") {
    const start = `${year}-04-06`;
    const end = `${year + 1}-04-06`;
    return state.transactions.filter((item) => item.date >= start && item.date < end);
  }
  return state.transactions.filter((item) => item.date?.slice(0, 4) === String(year));
}

function totals() {
  const rows = yearTransactions();
  const income = rows.filter((item) => item.type === "income").reduce((sum, item) => sum + amountOf(item.amount), 0);
  const expenses = rows.filter((item) => item.type === "expense").reduce((sum, item) => sum + amountOf(item.amount), 0);
  return { income, expenses, profit: income - expenses, rows };
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function navigate(viewName) {
  const target = $(`#view-${viewName}`);
  if (!target) return;
  $$(".view").forEach((view) => view.classList.toggle("active", view === target));
  $$(".nav-item").forEach((button) => button.classList.toggle("active", button.dataset.view === viewName));
  const activeNav = $(`.nav-item[data-view="${viewName}"]`);
  $("#breadcrumbCurrent").textContent = activeNav?.textContent.trim().replace(/\s+\d+$/, "") || "Workspace";
  if (viewName === "transactions") renderTransactions();
  if (viewName === "receipts") renderSavedReceipts();
  if (viewName === "tax") renderTaxSummary();
  if (viewName === "settings") fillSettings();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function populateRegionSelects() {
  $("#usRegion").innerHTML = states
    .map((name) => `<option value="${escapeHTML(name)}">${escapeHTML(name)}</option>`)
    .join("");
  $("#usRegion").value = state.preferences.usRegion;
  $("#ukRegion").value = state.preferences.ukRegion;
}

function renderDashboard() {
  const { income, expenses, profit, rows } = totals();
  $$("#taxYear option").forEach((option) => {
    const year = Number(option.value);
    option.textContent = state.preferences.country === "UK"
      ? `${year}–${String(year + 1).slice(-2)}`
      : String(year);
  });
  $("#incomeTotal").textContent = formatMoney(income);
  $("#expenseTotal").textContent = formatMoney(expenses);
  $("#profitTotal").textContent = formatMoney(profit);
  $("#reserveTotal").textContent = formatMoney(Math.max(0, profit) * amountOf(state.preferences.rate) / 100);
  $("#incomeCount").textContent = rows.filter((row) => row.type === "income").length;
  $("#expenseCount").textContent = rows.filter((row) => row.type === "expense").length;
  $("#navCount").textContent = state.transactions.length;
  $("#uncategorizedCount").textContent = rows.filter((row) => !row.category).length;
  $("#reserveRateLabel").textContent = `${amountOf(state.preferences.rate)}%`;
  $("#reserveProgress").style.width = `${Math.min(100, amountOf(state.preferences.rate) * 2)}%`;
  $("#snapshotIncome").textContent = formatMoney(income);
  $("#snapshotExpenses").textContent = `−${formatMoney(expenses)}`;
  $("#snapshotProfit").textContent = formatMoney(profit);
  $("#ledgerIncome").textContent = formatMoney(income);
  $("#ledgerExpenses").textContent = formatMoney(expenses);
  $("#ledgerNet").textContent = formatMoney(profit);
  $("#ledgerCount").textContent = rows.length;
  $("#transactionRange").textContent = `For tax year ${taxYearLabel()}`;
  const country = state.preferences.country;
  const region = country === "US" ? state.preferences.usRegion : state.preferences.ukRegion;
  $("#countryFlag").textContent = country === "US" ? "🇺🇸" : "🇬🇧";
  $("#jurisdictionName").textContent = country === "US"
    ? `United States · ${region}`
    : `United Kingdom · ${region}`;
  $("#entityLabel").textContent = entityLabel();
  $("#greetingName").textContent = state.profile.name.split(/\s+/)[0] || "there";
  $("#profileName").textContent = state.profile.name;
  $("#profileBusiness").textContent = state.profile.business || state.profile.type;
  $("#avatarInitials").textContent = state.profile.name.split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase();
  $("#demoBannerText").textContent = state.demoMode
    ? "Demo workspace · Example figures only. No data leaves this browser."
    : "Your workspace · Records are saved only in this browser.";
  $("#currencyPrefix").textContent = currencySymbol();
  $("#receiptCurrency").textContent = currencySymbol();
  $("#settingsTransactionCount").textContent = `${state.transactions.length} records`;
  renderRecentActivity(rows);
  renderTransactions();
  renderSavedReceipts();
  renderIndustryPrompts();
  renderTaxSummary();
}

function currencySymbol() {
  return currency() === "GBP" ? "£" : "$";
}

function entityLabel() {
  const labels = {
    sole: state.preferences.country === "UK" ? "Sole trader" : "Sole proprietor",
    single: "Single-member LLC",
    partnership: state.preferences.country === "UK" ? "Business partnership" : "Partnership",
    llp: "Limited liability partnership (LLP)",
    company: state.preferences.country === "UK" ? "Limited company" : "Corporation",
  };
  return labels[state.preferences.entity] || labels.sole;
}

function populateEntityOptions() {
  const uk = state.preferences.country === "UK";
  const choices = uk
    ? [["sole", "Sole trader"], ["partnership", "Business partnership"], ["llp", "Limited liability partnership (LLP)"], ["company", "Limited company"]]
    : [["sole", "Sole proprietor / self-employed"], ["single", "Single-member LLC"], ["partnership", "Partnership"], ["company", "Corporation"]];
  if (!choices.some(([value]) => value === state.preferences.entity)) {
    state.preferences.entity = state.preferences.entity === "single" ? "sole" : "partnership";
  }
  const select = $("#entitySelect");
  const current = state.preferences.entity;
  select.innerHTML = choices.map(([value, label]) => `<option value="${value}">${escapeHTML(label)}</option>`).join("");
  select.value = current;
  renderOptionTranslations();
}

function renderRecentActivity(rows = yearTransactions()) {
  const recent = [...rows].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  $("#recentActivity").innerHTML = recent.length
    ? recent.map((item) => `
      <div class="activity-row">
        <span class="activity-symbol ${item.type === "expense" ? "expense" : ""}">${item.type === "income" ? "↙" : "↗"}</span>
        <span class="activity-description"><strong>${escapeHTML(item.description)}</strong><small>${escapeHTML(item.category || "Uncategorized")} · ${formatDate(item.date)}</small></span>
        <span class="activity-amount ${item.type === "expense" ? "expense" : ""}">${item.type === "expense" ? "−" : "+"}${formatMoney(item.amount, 2)}</span>
      </div>`).join("")
    : `<div class="empty-state"><div>✳</div><strong>Nothing on the books yet</strong><p>Add a transaction to get started.</p></div>`;
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(`${value}T12:00:00`);
  const locale = state.preferences.country === "UK" ? "en-GB" : "en-US";
  return new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", year: "numeric" }).format(date);
}

function renderTransactions() {
  if (!$("#transactionRows")) return;
  const search = $("#transactionSearch")?.value.trim().toLowerCase() || "";
  const type = $("#typeFilter")?.value || "all";
  const rows = yearTransactions()
    .filter((item) => type === "all" || item.type === type)
    .filter((item) => `${item.description} ${item.category} ${item.note || ""}`.toLowerCase().includes(search))
    .sort((a, b) => b.date.localeCompare(a.date));
  $("#transactionRows").innerHTML = rows.map((item) => `
    <tr>
      <td><div class="transaction-title"><span class="row-icon ${item.type === "expense" ? "expense" : ""}">${item.type === "income" ? "↙" : "↗"}</span><strong>${escapeHTML(item.description)}</strong></div></td>
      <td><span class="category-pill">${escapeHTML(item.category || "Uncategorized")}</span></td>
      <td>${formatDate(item.date)}</td>
      <td><span class="type-label">${item.type === "income" ? "Income" : "Expense"}</span></td>
      <td class="amount-cell ${item.type === "expense" ? "expense" : ""}">${item.type === "expense" ? "−" : "+"}${formatMoney(item.amount, 2)}</td>
      <td><button class="delete-row" data-delete="${escapeHTML(item.id)}" aria-label="Delete ${escapeHTML(item.description)}">×</button></td>
    </tr>`).join("");
  $("#emptyTransactions").classList.toggle("hidden", rows.length > 0);
  $(".table-wrap").classList.toggle("hidden", rows.length === 0);
}

function renderSavedReceipts() {
  if (!$("#savedReceiptsList")) return;
  const receipts = [...state.receipts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  $("#savedReceiptsList").innerHTML = receipts.length
    ? receipts.map((receipt) => `
      <div class="saved-receipt-row">
        <span class="saved-receipt-symbol">▤</span>
        <span><strong>${escapeHTML(receipt.number)} · ${escapeHTML(receipt.client)}</strong><br><small>${escapeHTML(receipt.item)} · ${formatDate(receipt.date)}</small></span>
        <b>${formatMoney(receipt.amount, 2)}</b>
        <span class="category-pill">Recorded</span>
      </div>`).join("")
    : `<p class="privacy-note">Your saved invoices will appear here.</p>`;
}

function selectedIndustry() {
  const key = $("#settingsType")?.value || state.profile.industry || "other";
  return industryPrompts[key] ? key : "other";
}

function renderIndustryPrompts() {
  if (!$("#industryPrompts")) return;
  const key = selectedIndustry();
  const prompts = [...industryPrompts[key], ...(state.profile.customIssues || [])];
  $("#industryPrompts").innerHTML = prompts.map((prompt, index) => {
    const checkKey = `${key}:${index}`;
    const checked = Boolean(state.profile.promptChecks?.[checkKey]);
    const translated = industryPromptTranslations[prompt] || [];
    return `<label class="industry-prompt ${checked ? "checked" : ""}">
      <input type="checkbox" data-industry-prompt="${index}" ${checked ? "checked" : ""}>
      <span>${escapeHTML(prompt)}${translated.map((text, languageIndex) => `<span class="translation-line generated-translation" data-lang="${languageIndex === 0 ? "zh" : "es"}">${escapeHTML(text)}</span>`).join("")}</span>
    </label>`;
  }).join("");
  const currentIndustry = $("#settingsType")?.value || state.profile.industry;
  $("#customIndustryWrap").classList.toggle("hidden", currentIndustry !== "other");
  if (document.activeElement !== $("#customIndustry")) {
    $("#customIndustry").value = state.profile.customIndustry || "";
  }
}

function renderBilingualLabels() {
  document.body.classList.toggle("show-zh", Boolean($("#showChinese")?.checked));
  document.body.classList.toggle("show-es", Boolean($("#showSpanish")?.checked));
  $$("[data-translation-key]").forEach((element) => {
    element.querySelectorAll(":scope > .generated-translation").forEach((line) => line.remove());
    const translations = formTranslations[element.dataset.translationKey];
    if (!translations) return;
    const textNode = [...element.childNodes].find((node) =>
      node.nodeType === Node.TEXT_NODE && node.textContent.trim(),
    );
    const insertionPoint = textNode?.nextSibling || null;
    for (const [language, text] of Object.entries(translations)) {
      const line = document.createElement("span");
      line.className = "translation-line generated-translation";
      line.dataset.lang = language;
      line.textContent = text;
      element.insertBefore(line, insertionPoint);
    }
  });
  renderOptionTranslations();
  renderPlaceholderTranslations();
}

function renderOptionTranslations() {
  const showChinese = Boolean($("#showChinese")?.checked);
  const showSpanish = Boolean($("#showSpanish")?.checked);
  $$("select option").forEach((option) => {
    option.dataset.originalLabel ||= option.textContent;
    const english = option.dataset.originalLabel;
    const translated = optionTranslations[english];
    const labels = [english];
    if (showChinese && translated?.zh) labels.push(translated.zh);
    if (showSpanish && translated?.es) labels.push(translated.es);
    option.textContent = labels.join(" · ");
  });
}

function renderPlaceholderTranslations() {
  const showChinese = Boolean($("#showChinese")?.checked);
  const showSpanish = Boolean($("#showSpanish")?.checked);
  $$("input[placeholder], textarea[placeholder]").forEach((input) => {
    input.dataset.originalPlaceholder ||= input.placeholder;
    const english = input.dataset.originalPlaceholder;
    const translated = placeholderTranslations[english];
    const labels = [english];
    if (showChinese && translated?.zh) labels.push(translated.zh);
    if (showSpanish && translated?.es) labels.push(translated.es);
    input.placeholder = labels.join(" · ");
  });
}

function renderGuidance(payload) {
  const status = $("#ukGuidanceStatus");
  const dot = $("#guidanceStatusDot");
  const fetched = $("#ukGuidanceFetched");
  const sources = $("#ukGuidanceSources");
  const stateLabel = {
    fresh: "Official source check complete",
    cached: "Showing recently checked official guidance",
    stale: "Live check failed · showing last saved official guidance",
    partial: "Some sources updated · others need a retry",
    unavailable: "Could not reach GOV.UK · no saved guidance available",
    loading: "Checking GOV.UK for current guidance…",
  };
  const tone = payload.status === "fresh" || payload.status === "cached" ? "good"
    : payload.status === "partial" ? "partial"
      : payload.status === "loading" ? "loading" : "warning";
  status.textContent = stateLabel[payload.status] || "Guidance status unavailable";
  dot.className = `guidance-status-dot ${tone}`;
  fetched.textContent = payload.lastChecked
    ? `Last checked ${new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(payload.lastChecked))}`
    : "";
  if (!payload.sources?.length) {
    sources.innerHTML = `<div class="guidance-empty">${payload.message ? escapeHTML(payload.message) : "No guidance could be retrieved. Retry when the connection is available."}</div>`;
    return;
  }
  sources.innerHTML = payload.sources.map((source) => `
    <article class="guidance-source ${source.status && source.status !== "current" ? "source-error" : ""}">
    <div class="source-heading"><strong>${escapeHTML(source.title)}</strong><span>${source.status && source.status !== "current" ? "Saved reference · refresh needed" : source.updatedAt ? `GOV.UK updated ${escapeHTML(formatDate(source.updatedAt.slice(0, 10)))}` : "Official source"}</span></div>
    <p>${escapeHTML(source.summary || source.error || "Open the official source to review the current guidance.")}</p>
      <a href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">Read official source <span>↗</span></a>
    </article>`).join("");
}

async function loadUkGuidance(force = false) {
  const panel = $("#officialGuidancePanel");
  if (!panel) return;
  if (state.preferences.country !== "UK") {
    panel.classList.add("hidden");
    return;
  }
  panel.classList.remove("hidden");
  const generation = ++guidanceRequestGeneration;
  let cached = null;
  try {
    cached = JSON.parse(localStorage.getItem(GUIDANCE_CACHE_KEY) || "null");
  } catch {
    cached = null;
  }
  if (!force && ["fresh", "partial", "cached"].includes(cached?.status) &&
      cached?.sources?.some((source) => source.status === "current") &&
      cached?.checkedAt && Date.now() - new Date(cached.checkedAt).getTime() < GUIDANCE_CACHE_MAX_AGE) {
    renderGuidance({ ...cached, status: cached.status === "unavailable" ? "unavailable" : "cached", lastChecked: cached.checkedAt });
    return;
  }
  if (cached?.sources?.length) {
    renderGuidance({ ...cached, status: "loading", message: "Checking for newer official guidance…" });
  } else {
    renderGuidance({ status: "loading", message: "Connecting to official UK guidance sources…" });
  }
  try {
    const response = await fetch(`/api/uk-guidance?region=${encodeURIComponent(state.preferences.ukRegion)}${force ? "&refresh=1" : ""}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`Guidance service returned ${response.status}`);
    const payload = await response.json();
    if (generation !== guidanceRequestGeneration || state.preferences.country !== "UK") return;
    const cacheValue = { ...payload, checkedAt: payload.lastChecked || new Date().toISOString() };
    if (payload.sources?.some((source) => source.status === "current")) {
      localStorage.setItem(GUIDANCE_CACHE_KEY, JSON.stringify(cacheValue));
    }
    renderGuidance(payload);
  } catch (error) {
    if (generation !== guidanceRequestGeneration) return;
    console.error("Could not refresh official UK guidance:", error);
    if (cached?.sources?.length) {
      renderGuidance({
        ...cached,
        status: "stale",
        message: "The live source check failed. Showing the last successfully saved source snapshot.",
      });
    } else {
      renderGuidance({
        status: "unavailable",
        message: "The official-source service could not be reached. No guidance is being presented as current; retry when online.",
      });
    }
  }
}

function renderTaxSummary() {
  if (!$("#formIncome")) return;
  populateEntityOptions();
  const { income, expenses, profit } = totals();
  const uk = state.preferences.country === "UK";
  const entity = state.preferences.entity;
  const region = uk ? state.preferences.ukRegion : state.preferences.usRegion;
  const rate = amountOf(state.preferences.rate);
  const formName = uk
    ? ({ sole: "SA103", single: "SA103", partnership: "SA800", llp: "SA800 · draft mapping", company: "CT600 · draft mapping" }[entity])
    : ({ sole: "Schedule C", single: "Schedule C", partnership: "Form 1065", company: "Form 1120" }[entity]);
  $("#formTitle").textContent = `${formName} · Draft preview`;
  $("#documentFormName").textContent = formName;
  $("#documentFormSubtitle").textContent = uk
    ? (entity === "company" ? "Corporation tax summary (draft mapping)" : ["partnership", "llp"].includes(entity) ? "Partnership income summary (draft mapping)" : "Self-employment income summary (draft mapping)")
    : entity === "company" ? "Corporation income summary (draft mapping)" : entity === "partnership" ? "Partnership income summary (draft mapping)" : "Profit or Loss From Business (draft mapping)";
  $("#authorityLabel").textContent = uk ? `UNITED KINGDOM · ${region.toUpperCase()}` : `UNITED STATES · ${region.toUpperCase()} · IRS`;
  $("#grossLabel").textContent = uk ? "Turnover / gross business income" : "Gross receipts or sales";
  $("#expenseLabel").textContent = uk ? "Recorded business expenses" : "Recorded business expenses";
  $("#profitLabel").textContent = uk ? "Net business profit (draft)" : "Net profit (draft)";
  $("#documentFootnote").textContent = uk
    ? `Illustrative mapping only. UK tax rules can differ across regions and business structures. Confirm current HMRC requirements, allowable expenses, and filing obligations before use.`
    : `Federal Schedule C outline only. ${region} state and local rules are not calculated or populated. Use the state reference links and verify current forms, filing duties, and eligibility directly with the relevant authorities. No government submission is available.`;
  $("#documentYear").textContent = taxYearLabel();
  $("#documentBusiness").textContent = state.profile.business || state.profile.name;
  $("#formIncome").textContent = formatMoney(income, 2);
  $("#formExpenses").textContent = formatMoney(expenses, 2);
  $("#formProfit").textContent = formatMoney(profit, 2);
  $("#formRate").textContent = `${rate}%`;
  $("#formEstimate").textContent = formatMoney(Math.max(0, profit) * rate / 100, 2);
  $("#settingsRate").value = rate;
  $("#planningRate").value = rate;
  $("#countrySelect").value = state.preferences.country;
  $("#usRegion").value = state.preferences.usRegion;
  $("#ukRegion").value = state.preferences.ukRegion;
  $("#usRegionWrap").classList.toggle("hidden", uk);
  $("#ukRegionWrap").classList.toggle("hidden", !uk);
  $("#officialGuidancePanel").classList.toggle("hidden", !uk);
  $("#usGuidancePanel").classList.toggle("hidden", uk);
  $("#usRegionWrap").classList.toggle("hidden", uk);
  $("#usGuidanceState").textContent = `IRS federal basics + ${state.preferences.usRegion} state reference`;
  $("#stateSourceTitle").textContent = `${state.preferences.usRegion} (${stateAbbreviations[state.preferences.usRegion] || "—"}) state tax authority`;
  renderUsStateChecklist();
  $("#localConventions").textContent = uk
    ? "UK: GBP (£), HMRC / Self Assessment / VAT; tax year 6 April–5 April; dates shown day/month/year. The demo does not apply current tax rules. Currency changes do not convert amounts."
    : "US: USD ($), IRS / state return / sales tax; this demo uses calendar years and US date formatting. State and local rules are not calculated. Currency changes do not convert amounts.";
  renderBilingualLabels();
}

function renderUsStateChecklist() {
  const container = $("#usStateChecklist");
  if (!container) return;
  const checklistKey = `${currentYear()}:${state.preferences.usRegion}`;
  const checkedItems = state.profile.usStateChecks?.[checklistKey] || {};
  container.innerHTML = usStateChecks.map(([id, prompt, translationKey]) => `
    <label class="us-state-check">
      <input type="checkbox" data-us-check="${id}" ${checkedItems[id] ? "checked" : ""}>
      <span data-translation-key="${translationKey}">${escapeHTML(prompt)}</span>
    </label>`).join("");
}

function fillSettings() {
  $("#settingsName").value = state.profile.name;
  $("#settingsBusiness").value = state.profile.business;
  $("#settingsType").value = state.profile.industry || "other";
  $("#customIndustry").value = state.profile.customIndustry || "";
  $("#currencySelect").value = currency();
  $("#settingsRate").value = state.preferences.rate;
  $("#settingsTransactionCount").textContent = `${state.transactions.length} records`;
  $("#settingsLogoStatus").textContent = state.logo ? "Added on this device" : "Not added";
  renderIndustryPrompts();
}

function updateCategoryOptions(type, selected = "") {
  const select = $("#transactionCategory");
  select.innerHTML = categories[type].map((category) => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join("");
  if (selected && categories[type].includes(selected)) select.value = selected;
  renderOptionTranslations();
}

function openTransactionForm() {
  const form = $("#transactionForm");
  form.classList.remove("hidden");
  form.elements.date.value ||= new Date().toISOString().slice(0, 10);
  form.scrollIntoView({ behavior: "smooth", block: "center" });
  form.elements.description.focus({ preventScroll: true });
}

function addTransaction(data) {
  const row = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    ...data,
    amount: amountOf(data.amount),
  };
  state.transactions.push(row);
  state.demoMode = false;
  if (!saveState()) {
    state.transactions.pop();
    return false;
  }
  renderDashboard();
  return true;
}

function downloadFile(filename, contents, type) {
  const blob = new Blob([contents], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function exportCsv() {
  const header = ["Date", "Description", "Type", "Category", "Amount", "Note"];
  const rows = yearTransactions().map((item) => [item.date, item.description, item.type, item.category, amountOf(item.amount).toFixed(2), item.note || ""]);
  const csv = [header, ...rows].map((row) => row.map((field) => `"${String(field).replaceAll('"', '""')}"`).join(",")).join("\r\n");
  downloadFile(`ledgerly-transactions-${taxYearFileSuffix()}.csv`, `\uFEFF${csv}`, "text/csv;charset=utf-8");
  showToast("Your transaction CSV is ready.");
}

function updateReceiptPreview() {
  const form = $("#receiptForm");
  const values = new FormData(form);
  const business = $("#receiptBusiness").value.trim() || state.profile.business || "Your Studio";
  const client = String(values.get("client") || "").trim() || "Your client";
  const item = String(values.get("item") || "").trim() || "Your brilliant work";
  const subtotal = amountOf(values.get("amount"));
  const taxRate = amountOf(values.get("tax"));
  const tax = subtotal * taxRate / 100;
  const total = subtotal + tax;
  $("#previewBusiness").textContent = business;
  $("#previewClient").textContent = client;
  $("#previewItem").textContent = item;
  $("#previewNumber").textContent = values.get("number") || "INV-001";
  $("#previewDate").textContent = values.get("date") ? formatDate(values.get("date")) : "Today";
  $("#previewSubtotal").textContent = formatMoney(subtotal, 2);
  $("#previewSubtotal2").textContent = formatMoney(subtotal, 2);
  $("#previewTaxRate").textContent = `${taxRate}%`;
  $("#previewTax").textContent = formatMoney(tax, 2);
  $("#previewTotal").textContent = formatMoney(total, 2);
  $("#previewNote").textContent = String(values.get("note") || "").trim() || "Thank you for your business.";
}

function setLogo(dataUrl) {
  state.logo = dataUrl;
  const target = $("#logoPreview");
  const paperLogo = $("#paperLogo");
  target.innerHTML = dataUrl ? `<img src="${dataUrl}" alt="Business logo preview">` : "＋";
  paperLogo.innerHTML = dataUrl ? `<img src="${dataUrl}" alt="">` : "L.";
  $("#settingsLogoStatus").textContent = dataUrl ? "Added on this device" : "Not added";
}

function updateProfileName() {
  $("#profileName").textContent = state.profile.name;
  $("#profileBusiness").textContent = state.profile.business || state.profile.type;
  $("#greetingName").textContent = state.profile.name.split(/\s+/)[0] || "there";
  $("#avatarInitials").textContent = state.profile.name.split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase();
}

function printPreview(mode) {
  document.body.classList.add(mode === "invoice" ? "print-invoice" : "print-tax");
  window.print();
  setTimeout(() => document.body.classList.remove("print-invoice", "print-tax"), 1000);
}

function resetSample() {
  state = defaultState();
  saveState();
  populateRegionSelects();
  fillSettings();
  $("#showChinese").checked = state.preferences.showChinese;
  $("#showSpanish").checked = state.preferences.showSpanish;
  renderBilingualLabels();
  renderDashboard();
  loadUkGuidance(true);
  $("#receiptBusiness").value = state.profile.business;
  showToast("Sample workspace restored.");
}

function init() {
  populateRegionSelects();
  $("#taxYear").value = "2025";
  $("#settingsType").value = state.profile.industry || "other";
  $("#settingsRate").value = state.preferences.rate;
  $("#planningRate").value = state.preferences.rate;
  $("#countrySelect").value = state.preferences.country;
  $("#entitySelect").value = state.preferences.entity;
  $("#usRegion").value = state.preferences.usRegion;
  $("#ukRegion").value = state.preferences.ukRegion;
  $("#receiptBusiness").value = state.profile.business;
  $("#receiptForm").elements.date.value = new Date().toISOString().slice(0, 10);
  $("#receiptForm").elements.number.value = `INV-${String(state.receipts.length + 1).padStart(3, "0")}`;
  setLogo(state.logo);
  $("#showChinese").checked = Boolean(state.preferences.showChinese);
  $("#showSpanish").checked = Boolean(state.preferences.showSpanish);
  renderBilingualLabels();
  updateCategoryOptions("income");
  $("#transactionForm").elements.date.value = new Date().toISOString().slice(0, 10);
  $("#demoBannerText").textContent = state.demoMode
    ? "Demo workspace · Example figures only. No data leaves this browser."
    : "Your workspace · Records are saved only in this browser.";
  renderDashboard();
  loadUkGuidance(true);

  $$(".nav-item").forEach((button) => button.addEventListener("click", () => navigate(button.dataset.view)));
  $$(".profile-button, [data-open-view]").forEach((button) => button.addEventListener("click", () => navigate(button.dataset.view || button.dataset.openView)));
  $("#taxYear").addEventListener("change", renderDashboard);
  for (const [inputId, preference] of [["showChinese", "showChinese"], ["showSpanish", "showSpanish"]]) {
    $(`#${inputId}`).addEventListener("change", (event) => {
      state.preferences[preference] = event.target.checked;
      saveState();
      renderBilingualLabels();
    });
  }
  $("#showTransactionForm").addEventListener("click", openTransactionForm);
  $("#emptyAddTransaction").addEventListener("click", openTransactionForm);
  $(".close-form").addEventListener("click", () => $("#transactionForm").classList.add("hidden"));
  $("#transactionForm").elements.type.addEventListener("change", (event) => updateCategoryOptions(event.target.value));
  $("#transactionForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const added = addTransaction({
      description: values.get("description").trim(),
      amount: values.get("amount"),
      type: values.get("type"),
      category: values.get("category"),
      date: values.get("date"),
      note: values.get("note").trim(),
    });
    if (added) {
      event.currentTarget.reset();
      event.currentTarget.classList.add("hidden");
      event.currentTarget.elements.date.value = new Date().toISOString().slice(0, 10);
      updateCategoryOptions("income");
      showToast("Transaction added to your books.");
    }
  });
  $("#transactionSearch").addEventListener("input", renderTransactions);
  $("#typeFilter").addEventListener("change", renderTransactions);
  $("#transactionRows").addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete]");
    if (!button) return;
    state.transactions = state.transactions.filter((item) => item.id !== button.dataset.delete);
    state.receipts = state.receipts.filter((receipt) => receipt.id !== button.dataset.delete);
    state.demoMode = false;
    saveState();
    renderDashboard();
    showToast("Transaction removed.");
  });
  $("#exportCsv").addEventListener("click", exportCsv);

  $("#receiptForm").addEventListener("input", updateReceiptPreview);
  $("#receiptForm").addEventListener("change", updateReceiptPreview);
  $("#receiptBusiness").value = state.profile.business;
  updateReceiptPreview();
  $("#receiptForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const subtotal = amountOf(values.get("amount"));
    const taxRate = amountOf(values.get("tax"));
    const total = subtotal + subtotal * taxRate / 100;
    const invoice = {
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
      number: String(values.get("number")).trim(),
      client: String(values.get("client")).trim(),
      item: String(values.get("item")).trim(),
      amount: total,
      date: values.get("date"),
    };
    const transaction = {
      id: invoice.id,
      description: `${invoice.item} · ${invoice.client}`,
      amount: total,
      type: "income",
      category: "Client work",
      date: invoice.date,
      note: `Invoice ${invoice.number}`,
    };
    state.receipts.push(invoice);
    state.transactions.push(transaction);
    state.demoMode = false;
    if (!saveState()) {
      state.receipts.pop();
      state.transactions.pop();
      return;
    }
    renderDashboard();
    renderSavedReceipts();
    showToast(`${invoice.number} saved and recorded as income.`);
    event.currentTarget.elements.client.value = "";
    event.currentTarget.elements.item.value = "";
    event.currentTarget.elements.amount.value = "";
    event.currentTarget.elements.note.value = "";
    event.currentTarget.elements.number.value = `INV-${String(state.receipts.length + 1).padStart(3, "0")}`;
    updateReceiptPreview();
  });
  $("#logoUpload").addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      showToast("Choose a PNG, JPG, or WebP image.");
      event.target.value = "";
      return;
    }
    if (file.size > 1_500_000) {
      showToast("Choose a logo smaller than 1.5 MB for local storage.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      const oldLogo = state.logo;
      setLogo(String(reader.result));
      if (!saveState()) {
        state.logo = oldLogo;
        setLogo(oldLogo);
        return;
      }
      showToast("Logo saved on this device.");
    });
    reader.addEventListener("error", () => showToast("Could not read that logo file."));
    reader.readAsDataURL(file);
  });
  $("#printReceipt").addEventListener("click", () => printPreview("invoice"));

  $("#countrySelect").addEventListener("change", (event) => {
    state.preferences.country = event.target.value;
    state.preferences.currency = event.target.value === "UK" ? "GBP" : "USD";
    saveState();
    renderDashboard();
    showToast(`Region updated. Existing amounts were not converted to ${currency()}.`);
    loadUkGuidance(true);
  });
  $("#usRegion").addEventListener("change", (event) => {
    state.preferences.usRegion = event.target.value;
    saveState();
    renderDashboard();
  });
  $("#ukRegion").addEventListener("change", (event) => {
    state.preferences.ukRegion = event.target.value;
    saveState();
    renderDashboard();
    loadUkGuidance(true);
  });
  $("#usStateChecklist").addEventListener("change", (event) => {
    const checkbox = event.target.closest("[data-us-check]");
    if (!checkbox) return;
    const checklistKey = `${currentYear()}:${state.preferences.usRegion}`;
    state.profile.usStateChecks ||= {};
    state.profile.usStateChecks[checklistKey] ||= {};
    state.profile.usStateChecks[checklistKey][checkbox.dataset.usCheck] = checkbox.checked;
    saveState();
  });
  $("#refreshUkGuidance").addEventListener("click", () => loadUkGuidance(true));
  $("#entitySelect").addEventListener("change", (event) => {
    state.preferences.entity = event.target.value;
    saveState();
    renderDashboard();
  });
  $("#planningRate").addEventListener("change", (event) => {
    const value = Math.max(0, Math.min(100, amountOf(event.target.value)));
    state.preferences.rate = value;
    $("#settingsRate").value = value;
    saveState();
    renderDashboard();
  });
  $("#downloadTaxSummary").addEventListener("click", () => {
    const { income, expenses, profit } = totals();
    const stateChecklistKey = `${currentYear()}:${state.preferences.usRegion}`;
    const summary = {
      note: "Illustrative planning summary only. Not a tax return, tax advice, a state-specific tax calculation, or an official government filing.",
      taxYear: taxYearLabel(),
      country: state.preferences.country,
      region: state.preferences.country === "US" ? state.preferences.usRegion : state.preferences.ukRegion,
      business: state.profile.business,
      entity: entityLabel(),
      currency: currency(),
      grossIncome: Number(income.toFixed(2)),
      recordedExpenses: Number(expenses.toFixed(2)),
      netProfit: Number(profit.toFixed(2)),
      personalPlanningRatePercent: amountOf(state.preferences.rate),
      illustrativeSetAside: Number((Math.max(0, profit) * amountOf(state.preferences.rate) / 100).toFixed(2)),
      stateChecklist: state.preferences.country === "US"
        ? Object.fromEntries(usStateChecks.map(([id, prompt]) => [id, {
          prompt,
          markedReviewed: Boolean(state.profile.usStateChecks?.[stateChecklistKey]?.[id]),
        }]))
        : undefined,
      governmentSubmissionAvailable: false,
    };
    downloadFile(`ledgerly-tax-summary-${taxYearFileSuffix()}.json`, JSON.stringify(summary, null, 2), "application/json");
    showToast("Planning summary downloaded.");
  });
  $("#printTaxSummary").addEventListener("click", () => printPreview("tax"));

  $("#profileForm").addEventListener("submit", (event) => {
    event.preventDefault();
    state.profile.name = $("#settingsName").value.trim();
    state.profile.business = $("#settingsBusiness").value.trim();
    state.profile.industry = $("#settingsType").value;
    state.profile.customIndustry = $("#customIndustry").value.trim();
    state.profile.type = state.profile.industry === "other"
      ? state.profile.customIndustry || "Other / custom"
      : $("#settingsType").selectedOptions[0].dataset.originalLabel || $("#settingsType").selectedOptions[0].textContent;
    state.demoMode = false;
    if (saveState()) {
      updateProfileName();
      renderDashboard();
      renderIndustryPrompts();
      showToast("Business profile saved.");
    }
  });
  $("#settingsType").addEventListener("change", renderIndustryPrompts);
  $("#industryPrompts").addEventListener("change", (event) => {
    const checkbox = event.target.closest("[data-industry-prompt]");
    if (!checkbox) return;
    state.profile.promptChecks ||= {};
    state.profile.promptChecks[`${selectedIndustry()}:${checkbox.dataset.industryPrompt}`] = checkbox.checked;
    saveState();
    checkbox.closest(".industry-prompt").classList.toggle("checked", checkbox.checked);
  });
  $("#customPromptForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const prompt = $("#customPrompt").value.trim();
    if (!prompt) return;
    state.profile.customIssues ||= [];
    if (state.profile.customIssues.some((item) => item.toLowerCase() === prompt.toLowerCase())) {
      showToast("That custom prompt is already on your list.");
      return;
    }
    state.profile.customIssues.push(prompt);
    state.demoMode = false;
    if (saveState()) {
      $("#customPrompt").value = "";
      renderIndustryPrompts();
      showToast("Your industry-specific prompt was added.");
    }
  });
  $("#settingsRate").addEventListener("change", (event) => {
    state.preferences.rate = Math.max(0, Math.min(100, amountOf(event.target.value)));
    saveState();
    renderDashboard();
    showToast("Planning rate updated.");
  });
  $("#currencySelect").addEventListener("change", (event) => {
    state.preferences.currency = event.target.value;
    saveState();
    renderDashboard();
    updateReceiptPreview();
    showToast("Workspace currency updated. Existing amounts were not converted.");
  });
  $("#saveDefaults").addEventListener("click", () => {
    state.preferences.rate = Math.max(0, Math.min(100, amountOf($("#settingsRate").value)));
    state.preferences.currency = $("#currencySelect").value;
    saveState();
    renderDashboard();
    showToast("Workspace preferences saved.");
  });
  $("#clearData").addEventListener("click", () => {
    if (!window.confirm("Clear all saved transactions, invoices, profile details, and logo from this browser?")) return;
    state = {
      transactions: [],
      receipts: [],
      profile: { name: "Your name", business: "Your business", type: "Other small business" },
      preferences: { country: "UK", usRegion: "California", ukRegion: "England", entity: "sole", rate: 25, currency: "GBP", showChinese: false, showSpanish: false },
      logo: "",
      demoMode: false,
    };
    saveState();
    populateRegionSelects();
    fillSettings();
    setLogo("");
    $("#showChinese").checked = false;
    $("#showSpanish").checked = false;
    renderBilingualLabels();
    renderDashboard();
    showToast("Workspace data cleared.");
  });
  $("#resetDemo").addEventListener("click", resetSample);
  $("#aboutButton").addEventListener("click", () => $("#aboutDialog").showModal());
  $("#yearSelect")?.addEventListener("change", renderDashboard);
  $("#taxYear").addEventListener("change", renderDashboard);
  window.addEventListener("afterprint", () => document.body.classList.remove("print-invoice", "print-tax"));
}

init();
