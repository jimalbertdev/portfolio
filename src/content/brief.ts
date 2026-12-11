import type { Language, Localized } from '../content'

const l = (es: string, en: string): Localized<string> => ({ es, en })

export type BriefOption = {
  value: string
  label: Localized<string>
}

export type BriefProduct = {
  id: string
  name: string
  price: string
  discount: string
  category: string
  description: string
}

export type BriefForm = {
  name: string
  email: string
  phone: string
  preferredContact: string
  country: string
  city: string
  projectType: string
  goals: string[]
  projectDescription: string
  existingSite: string
  existingUrl: string
  socialLinks: string
  brandName: string
  brandDescription: string
  audience: string
  competitors: string
  brandAssets: string[]
  brandAssetsNotes: string
  brandColors: string
  brandStyles: string[]
  sellsProducts: string
  productCategories: string[]
  productCount: string
  currency: string
  products: BriefProduct[]
  productsLater: boolean
  generalDiscount: string
  discountNotes: string
  shipping: string[]
  payments: string[]
  pages: string[]
  features: string[]
  languages: string[]
  contentProviders: string[]
  contentNotes: string
  seoKeywords: string
  designStyles: string[]
  designNotes: string
  inspiration: string
  domainStatus: string
  domainName: string
  hostingStatus: string
  maintenance: string
  timeline: string
  budget: string
  launchDate: string
  extraNotes: string
  consent: boolean
}

export const briefEmail = 'jim.alberto@gmail.com'

export function newProduct(): BriefProduct {
  return {
    id:
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `product-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name: '',
    price: '',
    discount: '',
    category: '',
    description: '',
  }
}

export const initialBrief: BriefForm = {
  name: '',
  email: '',
  phone: '',
  preferredContact: 'whatsapp',
  country: '',
  city: '',
  projectType: '',
  goals: [],
  projectDescription: '',
  existingSite: 'no',
  existingUrl: '',
  socialLinks: '',
  brandName: '',
  brandDescription: '',
  audience: '',
  competitors: '',
  brandAssets: [],
  brandAssetsNotes: '',
  brandColors: '',
  brandStyles: [],
  sellsProducts: '',
  productCategories: [],
  productCount: '',
  currency: 'USD',
  products: [newProduct()],
  productsLater: false,
  generalDiscount: '',
  discountNotes: '',
  shipping: [],
  payments: [],
  pages: [],
  features: [],
  languages: ['es'],
  contentProviders: [],
  contentNotes: '',
  seoKeywords: '',
  designStyles: [],
  designNotes: '',
  inspiration: '',
  domainStatus: '',
  domainName: '',
  hostingStatus: '',
  maintenance: '',
  timeline: '',
  budget: '',
  launchDate: '',
  extraNotes: '',
  consent: false,
}

export const contactMethods: BriefOption[] = [
  { value: 'whatsapp', label: l('WhatsApp', 'WhatsApp') },
  { value: 'email', label: l('Email', 'Email') },
]

export const projectTypes: BriefOption[] = [
  { value: 'ecommerce', label: l('Tienda online', 'Online store') },
  { value: 'catalog', label: l('Catálogo de productos', 'Product catalog') },
  { value: 'corporate', label: l('Web corporativa', 'Corporate website') },
  { value: 'landing', label: l('Landing page', 'Landing page') },
  { value: 'portfolio', label: l('Portafolio', 'Portfolio') },
  { value: 'blog', label: l('Blog / contenido', 'Blog / content') },
  { value: 'booking', label: l('Reservas / citas', 'Bookings / appointments') },
  { value: 'other', label: l('Otro', 'Other') },
]

export const goals: BriefOption[] = [
  { value: 'sell', label: l('Vender online', 'Sell online') },
  { value: 'showcase', label: l('Mostrar productos', 'Showcase products') },
  { value: 'leads', label: l('Generar contactos', 'Generate leads') },
  { value: 'bookings', label: l('Recibir reservas o citas', 'Get bookings or appointments') },
  { value: 'brand', label: l('Construir marca', 'Build the brand') },
  { value: 'info', label: l('Dar información', 'Provide information') },
]

export const brandAssets: BriefOption[] = [
  { value: 'logo', label: l('Logo', 'Logo') },
  { value: 'colors', label: l('Colores de marca', 'Brand colors') },
  { value: 'fonts', label: l('Tipografías', 'Fonts') },
  { value: 'photos', label: l('Fotos de producto', 'Product photos') },
  { value: 'none', label: l('Todavía no tengo nada', 'I have nothing yet') },
]

export const brandStyles: BriefOption[] = [
  { value: 'minimal', label: l('Minimalista', 'Minimal') },
  { value: 'elegant', label: l('Elegante', 'Elegant') },
  { value: 'bold', label: l('Atrevido', 'Bold') },
  { value: 'romantic', label: l('Romántico', 'Romantic') },
  { value: 'natural', label: l('Natural', 'Natural') },
  { value: 'luxury', label: l('Lujo', 'Luxury') },
  { value: 'playful', label: l('Divertido', 'Playful') },
]

export const productCategories: BriefOption[] = [
  { value: 'makeup', label: l('Maquillaje', 'Makeup') },
  { value: 'skincare', label: l('Skincare', 'Skincare') },
  { value: 'accessories', label: l('Accesorios', 'Accessories') },
  { value: 'clothing', label: l('Ropa', 'Clothing') },
  { value: 'food', label: l('Alimentos', 'Food') },
  { value: 'services', label: l('Servicios', 'Services') },
  { value: 'other', label: l('Otro', 'Other') },
]

export const productCounts: BriefOption[] = [
  { value: '1-5', label: l('1–5 productos', '1–5 products') },
  { value: '6-20', label: l('6–20 productos', '6–20 products') },
  { value: '21-50', label: l('21–50 productos', '21–50 products') },
  { value: '50+', label: l('Más de 50', 'More than 50') },
  { value: 'unknown', label: l('No estoy seguro/a', 'Not sure') },
]

export const currencies: BriefOption[] = [
  { value: 'USD', label: l('USD · Dólar', 'USD · Dollar') },
  { value: 'EUR', label: l('EUR · Euro', 'EUR · Euro') },
  { value: 'COP', label: l('COP · Peso colombiano', 'COP · Colombian peso') },
  { value: 'PEN', label: l('PEN · Sol peruano', 'PEN · Peruvian sol') },
  { value: 'VES', label: l('VES · Bolívar', 'VES · Bolívar') },
  { value: 'other', label: l('Otra moneda', 'Other currency') },
]

export const shippingOptions: BriefOption[] = [
  { value: 'local', label: l('Entrega local', 'Local delivery') },
  { value: 'national', label: l('Envío nacional', 'National shipping') },
  { value: 'international', label: l('Envío internacional', 'International shipping') },
  { value: 'pickup', label: l('Retiro en tienda', 'Store pickup') },
  { value: 'digital', label: l('Productos digitales', 'Digital products') },
]

export const paymentOptions: BriefOption[] = [
  { value: 'card', label: l('Tarjeta', 'Card') },
  { value: 'paypal', label: l('PayPal', 'PayPal') },
  { value: 'mercadopago', label: l('MercadoPago', 'MercadoPago') },
  { value: 'transfer', label: l('Transferencia bancaria', 'Bank transfer') },
  { value: 'cash', label: l('Pago contra entrega', 'Cash on delivery') },
  { value: 'other', label: l('Otro', 'Other') },
]

export const pages: BriefOption[] = [
  { value: 'home', label: l('Inicio', 'Home') },
  { value: 'shop', label: l('Tienda', 'Shop') },
  { value: 'product', label: l('Detalle de producto', 'Product detail') },
  { value: 'about', label: l('Sobre nosotros', 'About us') },
  { value: 'contact', label: l('Contacto', 'Contact') },
  { value: 'faq', label: l('Preguntas frecuentes', 'FAQ') },
  { value: 'blog', label: l('Blog', 'Blog') },
  { value: 'policies', label: l('Políticas y legales', 'Policies and legal') },
  { value: 'checkout', label: l('Checkout', 'Checkout') },
  { value: 'account', label: l('Cuenta de cliente', 'Customer account') },
  { value: 'wishlist', label: l('Favoritos', 'Wishlist') },
  { value: 'gallery', label: l('Galería', 'Gallery') },
]

export const features: BriefOption[] = [
  { value: 'coupons', label: l('Cupones y descuentos', 'Coupons and discounts') },
  { value: 'inventory', label: l('Control de inventario', 'Inventory management') },
  { value: 'reviews', label: l('Reseñas de clientes', 'Customer reviews') },
  { value: 'newsletter', label: l('Newsletter', 'Newsletter') },
  { value: 'whatsapp', label: l('Chat por WhatsApp', 'WhatsApp chat') },
  { value: 'analytics', label: l('Analytics', 'Analytics') },
  { value: 'seo', label: l('SEO', 'SEO') },
  { value: 'multilingual', label: l('Multi-idioma', 'Multilingual') },
  { value: 'bookings', label: l('Reservas / citas', 'Bookings / appointments') },
  { value: 'admin', label: l('Panel de administración', 'Admin panel') },
  { value: 'invoices', label: l('Facturas', 'Invoices') },
  { value: 'email-marketing', label: l('Email marketing', 'Email marketing') },
  { value: 'instagram', label: l('Feed de Instagram', 'Instagram feed') },
]

export const languages: BriefOption[] = [
  { value: 'es', label: l('Español', 'Spanish') },
  { value: 'en', label: l('Inglés', 'English') },
  { value: 'pt', label: l('Portugués', 'Portuguese') },
  { value: 'other', label: l('Otro', 'Other') },
]

export const contentProviders: BriefOption[] = [
  { value: 'texts', label: l('Yo tengo los textos', 'I have the copy') },
  { value: 'copywriting', label: l('Necesito redacción', 'I need copywriting') },
  { value: 'photos', label: l('Yo tengo las fotos', 'I have the photos') },
  { value: 'photography', label: l('Necesito fotografía', 'I need photography') },
  { value: 'logo', label: l('Tengo logo', 'I have a logo') },
  { value: 'logo-design', label: l('Necesito logo', 'I need a logo') },
]

export const designStyles: BriefOption[] = [
  { value: 'minimal', label: l('Minimalista y limpio', 'Minimal and clean') },
  { value: 'elegant', label: l('Elegante y sofisticado', 'Elegant and sophisticated') },
  { value: 'bold', label: l('Atrevido y moderno', 'Bold and modern') },
  { value: 'romantic', label: l('Romántico y femenino', 'Romantic and feminine') },
  { value: 'natural', label: l('Natural y orgánico', 'Natural and organic') },
  { value: 'luxury', label: l('Lujo y exclusividad', 'Luxury and exclusive') },
  { value: 'playful', label: l('Divertido y colorido', 'Playful and colorful') },
]

export const timelines: BriefOption[] = [
  { value: 'asap', label: l('Lo antes posible', 'As soon as possible') },
  { value: '2-4-weeks', label: l('En 2–4 semanas', 'In 2–4 weeks') },
  { value: '1-2-months', label: l('En 1–2 meses', 'In 1–2 months') },
  { value: '3-plus-months', label: l('En 3 meses o más', 'In 3+ months') },
  { value: 'flexible', label: l('Flexible', 'Flexible') },
]

export const budgets: BriefOption[] = [
  { value: 'under-500', label: l('Menos de $500', 'Under $500') },
  { value: '500-1000', label: l('$500–$1,000', '$500–$1,000') },
  { value: '1000-2500', label: l('$1,000–$2,500', '$1,000–$2,500') },
  { value: '2500-5000', label: l('$2,500–$5,000', '$2,500–$5,000') },
  { value: '5000-plus', label: l('Más de $5,000', 'More than $5,000') },
  { value: 'unknown', label: l('No estoy seguro/a', 'Not sure') },
]

export const domainStatuses: BriefOption[] = [
  { value: 'have', label: l('Ya tengo dominio', 'I already have a domain') },
  { value: 'need', label: l('Necesito dominio', 'I need a domain') },
  { value: 'unknown', label: l('No estoy seguro/a', 'Not sure') },
]

export const hostingStatuses: BriefOption[] = [
  { value: 'have', label: l('Ya tengo hosting', 'I already have hosting') },
  { value: 'need', label: l('Necesito hosting', 'I need hosting') },
  { value: 'unknown', label: l('No estoy seguro/a', 'Not sure') },
]

export const maintenanceOptions: BriefOption[] = [
  { value: 'yes', label: l('Sí, quiero mantenimiento', 'Yes, I want maintenance') },
  { value: 'no', label: l('No por ahora', 'Not for now') },
  { value: 'unknown', label: l('No estoy seguro/a', 'Not sure') },
]

export const existingSiteOptions: BriefOption[] = [
  { value: 'no', label: l('No, es nueva', 'No, it is new') },
  { value: 'yes', label: l('Sí, quiero rediseñarla', 'Yes, I want to redesign it') },
]

export const sellsProductsOptions: BriefOption[] = [
  { value: 'yes', label: l('Sí, vendo productos', 'Yes, I sell products') },
  { value: 'no', label: l('No, solo servicios', 'No, services only') },
]

export const briefSteps = [
  {
    id: 'contact',
    title: l('Contacto', 'Contact'),
    description: l(
      'Lo básico para responder a tu solicitud y coordinar la propuesta.',
      'The basics I need to reply to your request and coordinate the proposal.',
    ),
  },
  {
    id: 'project',
    title: l('Proyecto', 'Project'),
    description: l(
      'Qué quieres construir y qué resultado esperas conseguir.',
      'What you want to build and the result you expect.',
    ),
  },
  {
    id: 'brand',
    title: l('Marca', 'Brand'),
    description: l(
      'Tu identidad, tu público y los recursos que ya tienes.',
      'Your identity, audience and the assets you already have.',
    ),
  },
  {
    id: 'products',
    title: l('Productos y ventas', 'Products and sales'),
    description: l(
      'Productos, precios, descuentos, pagos y envíos.',
      'Products, prices, discounts, payments and shipping.',
    ),
  },
  {
    id: 'pages',
    title: l('Páginas y funciones', 'Pages and features'),
    description: l(
      'Qué secciones necesitas y qué debe poder hacer el sitio.',
      'Which sections you need and what the site should be able to do.',
    ),
  },
  {
    id: 'content',
    title: l('Contenido y diseño', 'Content and design'),
    description: l(
      'Textos, fotos, referencias y el estilo visual que buscas.',
      'Copy, photos, references and the visual style you want.',
    ),
  },
  {
    id: 'technical',
    title: l('Técnico y tiempos', 'Technical and timeline'),
    description: l(
      'Dominio, hosting, fechas y presupuesto aproximado.',
      'Domain, hosting, dates and approximate budget.',
    ),
  },
  {
    id: 'review',
    title: l('Revisión y envío', 'Review and send'),
    description: l(
      'Revisa el resumen y envíamelo por WhatsApp o email.',
      'Review the summary and send it to me via WhatsApp or email.',
    ),
  },
]

export const briefText = {
  eyebrow: l('Brief de proyecto', 'Project brief'),
  title: l('Cuéntame tu proyecto', 'Tell me about your project'),
  intro: l(
    'Un cuestionario guiado para entender tu idea, tu marca y todo lo necesario para construir tu web. No necesitas conocimientos técnicos.',
    'A guided questionnaire to understand your idea, your brand and everything needed to build your website. No technical knowledge required.',
  ),
  note: l(
    'Toma unos 5–10 minutos. Se guarda automáticamente en este navegador y puedes salir y volver cuando quieras.',
    'It takes about 5–10 minutes. It saves automatically in this browser, so you can leave and come back whenever you want.',
  ),
  saved: l('Borrador guardado en este navegador', 'Draft saved in this browser'),
  step: l('Paso', 'Step'),
  next: l('Siguiente', 'Next'),
  back: l('Anterior', 'Back'),
  review: l('Revisar brief', 'Review brief'),
  sendWhatsApp: l('Enviar por WhatsApp', 'Send via WhatsApp'),
  sendEmail: l('Enviar por email', 'Send via email'),
  copySummary: l('Copiar resumen', 'Copy summary'),
  copied: l('Resumen copiado', 'Summary copied'),
  consent: l(
    'Acepto que Alberto use estos datos únicamente para preparar mi propuesta.',
    'I agree that Alberto may use this information solely to prepare my proposal.',
  ),
  consentHelp: l(
    'No comparto tus datos con terceros. Si prefieres, también puedes enviarme el resumen por WhatsApp.',
    'I do not share your data with third parties. If you prefer, you can also send me the summary via WhatsApp.',
  ),
  sendNote: l(
    'Al enviar, se abrirá WhatsApp o tu cliente de correo con el resumen listo. No se envía automáticamente.',
    'When you send, WhatsApp or your email client will open with the summary ready. Nothing is sent automatically.',
  ),
  summaryTitle: l('Nuevo brief de proyecto web', 'New website project brief'),
  summaryDate: l('Fecha', 'Date'),
  summaryContact: l('Contacto', 'Contact'),
  summaryProject: l('Proyecto', 'Project'),
  summaryBrand: l('Marca', 'Brand'),
  summaryProducts: l('Productos y ventas', 'Products and sales'),
  summaryPages: l('Páginas y funciones', 'Pages and features'),
  summaryContent: l('Contenido y diseño', 'Content and design'),
  summaryTechnical: l('Técnico y tiempos', 'Technical and timeline'),
  summaryNotes: l('Notas', 'Notes'),
  noValue: l('No especificado', 'Not specified'),
  productsLaterNote: l(
    'La lista de productos se enviará más adelante.',
    'The product list will be sent later.',
  ),
  addProduct: l('Añadir producto', 'Add product'),
  removeProduct: l('Eliminar', 'Remove'),
  productListTitle: l('Productos', 'Products'),
  productListHelp: l(
    'Añade los productos principales. Si tienes muchos, puedes enviar la lista completa después.',
    'Add the main products. If you have many, you can send the full list later.',
  ),
  productsNoNote: l(
    'Perfecto. Si no vendes productos, pasamos a las páginas y funciones del sitio.',
    'Perfect. If you do not sell products, we will move on to the pages and features.',
  ),
  contactHelp: l(
    'Así puedo responderte y coordinar la propuesta.',
    'This is how I can reply and coordinate the proposal.',
  ),
  projectHelp: l(
    'No necesitas tener todo definido. Si algo no está claro, elige la opción más cercana y explícalo abajo.',
    'You do not need to have everything figured out. If something is unclear, choose the closest option and explain below.',
  ),
  brandHelp: l(
    'Si todavía no tienes identidad visual, no te preocupes: también puedo ayudarte a crearla.',
    'If you do not have a visual identity yet, do not worry: I can help you create it too.',
  ),
  productsHelp: l(
    'Si vendes productos, aquí definimos precios, descuentos, pagos y envíos.',
    'If you sell products, we will define prices, discounts, payments and shipping here.',
  ),
  pagesHelp: l(
    'Marca lo que necesitas. Si no estás seguro/a, puedo recomendarte una estructura.',
    'Select what you need. If you are not sure, I can recommend a structure.',
  ),
  contentHelp: l(
    'Cuéntame qué material tienes y qué estilo visual te gusta.',
    'Tell me what material you have and which visual style you like.',
  ),
  technicalHelp: l(
    'Si no sabes qué dominio o hosting necesitas, no pasa nada: te asesoro.',
    'If you do not know which domain or hosting you need, that is fine: I will advise you.',
  ),
  reviewHelp: l(
    'Revisa el resumen. Puedes volver a cualquier paso desde la izquierda para corregir algo.',
    'Review the summary. You can go back to any step from the left to make changes.',
  ),
  edit: l('Editar respuestas', 'Edit answers'),
  reset: l('Empezar de nuevo', 'Start over'),
  resetConfirm: l(
    '¿Seguro que quieres borrar este borrador y empezar de nuevo?',
    'Are you sure you want to delete this draft and start over?',
  ),
  optional: l('Opcional', 'Optional'),
  required: l('Obligatorio', 'Required'),
  yes: l('Sí', 'Yes'),
  no: l('No', 'No'),
  notSure: l('No estoy seguro/a', 'Not sure'),
  selectPlaceholder: l('Selecciona una opción', 'Select an option'),
  errorRequired: l('Este campo es obligatorio.', 'This field is required.'),
  errorContact: l(
    'Déjame al menos un email o un WhatsApp para responderte.',
    'Leave me at least an email or WhatsApp so I can reply.',
  ),
  errorEmail: l('Escribe un email válido.', 'Enter a valid email.'),
  errorProduct: l(
    'Añade al menos un producto con nombre y precio, o marca que enviarás la lista después.',
    'Add at least one product with a name and price, or mark that you will send the list later.',
  ),
  errorConsent: l(
    'Acepta el uso de tus datos para enviar el brief.',
    'Please accept the use of your data to send the brief.',
  ),
  errorCopy: l(
    'No se pudo copiar. Selecciona el texto y cópialo manualmente.',
    'Could not copy. Select the text and copy it manually.',
  ),
  errorFix: l(
    'Revisa los campos marcados antes de continuar.',
    'Please review the highlighted fields before continuing.',
  ),
  name: l('Nombre y apellido', 'Full name'),
  namePlaceholder: l('Tu nombre', 'Your name'),
  email: l('Email', 'Email'),
  emailPlaceholder: l('tu@email.com', 'you@email.com'),
  phone: l('WhatsApp / teléfono', 'WhatsApp / phone'),
  phonePlaceholder: l('+58 424 000 0000', '+1 555 000 0000'),
  preferredContact: l('¿Cómo prefieres que te contacte?', 'How do you prefer to be contacted?'),
  country: l('País', 'Country'),
  countryPlaceholder: l('Venezuela, España, EE.UU...', 'Venezuela, Spain, US...'),
  city: l('Ciudad', 'City'),
  cityPlaceholder: l('Tu ciudad', 'Your city'),
  projectType: l('¿Qué tipo de web necesitas?', 'What type of website do you need?'),
  goals: l('¿Qué quieres lograr?', 'What do you want to achieve?'),
  projectDescription: l('Cuéntame tu idea', 'Tell me about your idea'),
  projectDescriptionPlaceholder: l(
    'Ej: quiero vender maquillaje online con 5% de descuento, mostrar productos y recibir pedidos por WhatsApp.',
    'Example: I want to sell makeup online with a 5% discount, showcase products and receive orders via WhatsApp.',
  ),
  existingSite: l('¿Ya tienes una web?', 'Do you already have a website?'),
  existingUrl: l('URL de la web actual', 'Current website URL'),
  existingUrlPlaceholder: l('https://tuweb.com', 'https://yoursite.com'),
  socialLinks: l('Redes sociales o referencias', 'Social media or references'),
  socialPlaceholder: l(
    'Instagram, TikTok, link de referencia...',
    'Instagram, TikTok, reference link...',
  ),
  brandName: l('Nombre de la marca', 'Brand name'),
  brandNamePlaceholder: l('Ej: Eliana Beauty', 'Example: Eliana Beauty'),
  brandDescription: l('¿Qué vendes o qué haces?', 'What do you sell or do?'),
  brandDescriptionPlaceholder: l(
    'Describe tu negocio en 2–3 líneas.',
    'Describe your business in 2–3 lines.',
  ),
  audience: l('¿A quién va dirigido?', 'Who is it for?'),
  audiencePlaceholder: l(
    'Ej: mujeres de 20–40 años interesadas en maquillaje.',
    'Example: women aged 20–40 interested in makeup.',
  ),
  competitors: l('Competidores o marcas que te gustan', 'Competitors or brands you like'),
  competitorsPlaceholder: l(
    'Nombres o links de referencia.',
    'Names or reference links.',
  ),
  brandAssets: l('¿Qué tienes ya?', 'What do you already have?'),
  brandAssetsNotes: l('Notas sobre logo, colores o tipografías', 'Notes about logo, colors or fonts'),
  brandAssetsNotesPlaceholder: l(
    'Ej: tengo logo en PNG, quiero tonos rosados y dorados.',
    'Example: I have a PNG logo, I want pink and gold tones.',
  ),
  brandColors: l('Colores o estilo de marca', 'Brand colors or style'),
  brandColorsPlaceholder: l(
    'Ej: rosa, nude, dorado, minimalista.',
    'Example: pink, nude, gold, minimal.',
  ),
  brandStyles: l('Personalidad de la marca', 'Brand personality'),
  sellsProducts: l('¿Vas a vender productos?', 'Will you sell products?'),
  productCategories: l('Categorías de productos', 'Product categories'),
  productCount: l('¿Cuántos productos tienes?', 'How many products do you have?'),
  product: l('Producto', 'Product'),
  products: l('Productos', 'Products'),
  currency: l('Moneda', 'Currency'),
  generalDiscount: l('Descuento general (%)', 'General discount (%)'),
  generalDiscountPlaceholder: l('Ej: 5', 'Example: 5'),
  discountNotes: l('Condiciones de descuento', 'Discount conditions'),
  discountNotesPlaceholder: l(
    'Ej: 5% en toda la tienda durante el lanzamiento.',
    'Example: 5% off the entire store during launch.',
  ),
  shipping: l('Envíos', 'Shipping'),
  payments: l('Métodos de pago', 'Payment methods'),
  pages: l('Páginas que necesitas', 'Pages you need'),
  features: l('Funciones que te interesan', 'Features you are interested in'),
  languages: l('Idiomas del sitio', 'Site languages'),
  contentProviders: l('¿Quién aporta el contenido?', 'Who provides the content?'),
  contentNotes: l('Notas sobre textos, fotos o logo', 'Notes about copy, photos or logo'),
  contentNotesPlaceholder: l(
    'Ej: tengo fotos de productos, necesito redacción para la home.',
    'Example: I have product photos, I need copy for the home page.',
  ),
  seoKeywords: l('Palabras clave o búsquedas importantes', 'Keywords or important searches'),
  seoKeywordsPlaceholder: l(
    'Ej: maquillaje online, maquillaje natural, tienda de belleza.',
    'Example: online makeup, natural makeup, beauty store.',
  ),
  designStyles: l('Estilo visual', 'Visual style'),
  designNotes: l('¿Cómo imaginas el diseño?', 'How do you imagine the design?'),
  designNotesPlaceholder: l(
    'Describe colores, sensaciones o elementos que quieres ver.',
    'Describe colors, feelings or elements you want to see.',
  ),
  inspiration: l('Webs o marcas de inspiración', 'Websites or brands for inspiration'),
  inspirationPlaceholder: l(
    'Pega links de sitios que te gusten.',
    'Paste links to sites you like.',
  ),
  domainStatus: l('Dominio', 'Domain'),
  domainName: l('¿Qué dominio tienes o quieres?', 'Which domain do you have or want?'),
  domainNamePlaceholder: l('Ej: elianabeauty.com', 'Example: elianabeauty.com'),
  hostingStatus: l('Hosting', 'Hosting'),
  maintenance: l('Mantenimiento', 'Maintenance'),
  timeline: l('¿Para cuándo lo necesitas?', 'When do you need it?'),
  budget: l('Presupuesto aproximado', 'Approximate budget'),
  launchDate: l('Fecha ideal de lanzamiento', 'Ideal launch date'),
  extraNotes: l('Algo más que deba saber', 'Anything else I should know'),
  extraNotesPlaceholder: l(
    'Cualquier detalle, restricción o idea adicional.',
    'Any additional detail, constraint or idea.',
  ),
  productName: l('Nombre del producto', 'Product name'),
  productNamePlaceholder: l('Ej: Labial nude', 'Example: Nude lipstick'),
  productPrice: l('Precio', 'Price'),
  productPricePlaceholder: l('Ej: 25', 'Example: 25'),
  productDiscount: l('Descuento (%)', 'Discount (%)'),
  productDiscountPlaceholder: l('Ej: 5', 'Example: 5'),
  productCategory: l('Categoría', 'Category'),
  productDescription: l('Descripción corta', 'Short description'),
  productDescriptionPlaceholder: l(
    'Color, tono, tamaño o detalle importante.',
    'Color, shade, size or important detail.',
  ),
  productsLater: l(
    'Todavía no tengo la lista completa; la envío después.',
    'I do not have the full list yet; I will send it later.',
  ),
  summary: l('Resumen del brief', 'Brief summary'),
} as const

export type BriefTextKey = keyof typeof briefText

export function loadBrief(): BriefForm {
  try {
    const raw = window.localStorage.getItem('aj:brief')
    if (!raw) return initialBrief

    const parsed = JSON.parse(raw) as Partial<BriefForm>
    return {
      ...initialBrief,
      ...parsed,
      products:
        Array.isArray(parsed.products) && parsed.products.length > 0
          ? parsed.products
          : initialBrief.products,
      languages:
        Array.isArray(parsed.languages) && parsed.languages.length > 0
          ? parsed.languages
          : initialBrief.languages,
    }
  } catch {
    return initialBrief
  }
}

export function saveBrief(form: BriefForm): void {
  try {
    window.localStorage.setItem('aj:brief', JSON.stringify(form))
  } catch {
    return
  }
}

function labelsFor(values: string[], options: BriefOption[], language: Language): string {
  return values
    .map((value) => options.find((option) => option.value === value)?.label[language] ?? value)
    .join(', ')
}

function valueOrDash(value: string, language: Language): string {
  return value.trim() || briefText.noValue[language]
}

export function buildBriefSummary(form: BriefForm, language: Language): string {
  const t = (key: BriefTextKey) => briefText[key][language]
  const projectType = projectTypes.find((option) => option.value === form.projectType)
  const lines: string[] = [
    t('summaryTitle'),
    `${t('summaryDate')}: ${new Date().toLocaleDateString(language === 'es' ? 'es-VE' : 'en-US', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })}`,
    '',
    `## ${t('summaryContact')}`,
    `- ${t('name')}: ${valueOrDash(form.name, language)}`,
    `- ${t('email')}: ${valueOrDash(form.email, language)}`,
    `- ${t('phone')}: ${valueOrDash(form.phone, language)}`,
    `- ${t('preferredContact')}: ${labelsFor([form.preferredContact], contactMethods, language)}`,
    `- ${t('country')}: ${valueOrDash(form.country, language)}`,
    `- ${t('city')}: ${valueOrDash(form.city, language)}`,
    '',
    `## ${t('summaryProject')}`,
    `- ${t('projectType')}: ${projectType?.label[language] ?? briefText.noValue[language]}`,
    `- ${t('goals')}: ${labelsFor(form.goals, goals, language) || briefText.noValue[language]}`,
    `- ${t('projectDescription')}: ${valueOrDash(form.projectDescription, language)}`,
    `- ${t('existingSite')}: ${labelsFor([form.existingSite], existingSiteOptions, language) || briefText.noValue[language]}`,
    `- ${t('existingUrl')}: ${valueOrDash(form.existingUrl, language)}`,
    `- ${t('socialLinks')}: ${valueOrDash(form.socialLinks, language)}`,
    '',
    `## ${t('summaryBrand')}`,
    `- ${t('brandName')}: ${valueOrDash(form.brandName, language)}`,
    `- ${t('brandDescription')}: ${valueOrDash(form.brandDescription, language)}`,
    `- ${t('audience')}: ${valueOrDash(form.audience, language)}`,
    `- ${t('competitors')}: ${valueOrDash(form.competitors, language)}`,
    `- ${t('brandAssets')}: ${labelsFor(form.brandAssets, brandAssets, language) || briefText.noValue[language]}`,
    `- ${t('brandColors')}: ${valueOrDash(form.brandColors, language)}`,
    `- ${t('brandStyles')}: ${labelsFor(form.brandStyles, brandStyles, language) || briefText.noValue[language]}`,
    `- ${t('brandAssetsNotes')}: ${valueOrDash(form.brandAssetsNotes, language)}`,
    '',
    `## ${t('summaryProducts')}`,
    `- ${t('sellsProducts')}: ${labelsFor([form.sellsProducts], sellsProductsOptions, language) || briefText.noValue[language]}`,
    `- ${t('productCategories')}: ${labelsFor(form.productCategories, productCategories, language) || briefText.noValue[language]}`,
    `- ${t('productCount')}: ${labelsFor([form.productCount], productCounts, language) || briefText.noValue[language]}`,
    `- ${t('currency')}: ${labelsFor([form.currency], currencies, language)}`,
    `- ${t('generalDiscount')}: ${form.generalDiscount ? `${form.generalDiscount}%` : briefText.noValue[language]}`,
    `- ${t('discountNotes')}: ${valueOrDash(form.discountNotes, language)}`,
    `- ${t('shipping')}: ${labelsFor(form.shipping, shippingOptions, language) || briefText.noValue[language]}`,
    `- ${t('payments')}: ${labelsFor(form.payments, paymentOptions, language) || briefText.noValue[language]}`,
  ]

  if (form.sellsProducts === 'yes') {
    if (form.productsLater) {
      lines.push(`- ${t('productsLater')}`)
    } else {
      const productLines = form.products
        .filter((product) => product.name.trim() || product.price.trim())
        .map(
          (product, index) =>
            `${index + 1}. ${product.name || '—'} | ${product.price || '—'} ${form.currency} | ${
              product.discount ? `${product.discount}%` : '—'
            } | ${labelsFor([product.category], productCategories, language) || '—'} | ${product.description || '—'}`,
        )
      if (productLines.length > 0) {
        lines.push(`- ${t('products')}:`, ...productLines)
      }
    }
  }

  lines.push(
    '',
    `## ${t('summaryPages')}`,
    `- ${t('pages')}: ${labelsFor(form.pages, pages, language) || briefText.noValue[language]}`,
    `- ${t('features')}: ${labelsFor(form.features, features, language) || briefText.noValue[language]}`,
    `- ${t('languages')}: ${labelsFor(form.languages, languages, language) || briefText.noValue[language]}`,
    '',
    `## ${t('summaryContent')}`,
    `- ${t('contentProviders')}: ${labelsFor(form.contentProviders, contentProviders, language) || briefText.noValue[language]}`,
    `- ${t('contentNotes')}: ${valueOrDash(form.contentNotes, language)}`,
    `- ${t('seoKeywords')}: ${valueOrDash(form.seoKeywords, language)}`,
    `- ${t('designStyles')}: ${labelsFor(form.designStyles, designStyles, language) || briefText.noValue[language]}`,
    `- ${t('designNotes')}: ${valueOrDash(form.designNotes, language)}`,
    `- ${t('inspiration')}: ${valueOrDash(form.inspiration, language)}`,
    '',
    `## ${t('summaryTechnical')}`,
    `- ${t('domainStatus')}: ${labelsFor([form.domainStatus], domainStatuses, language) || briefText.noValue[language]}`,
    `- ${t('domainName')}: ${valueOrDash(form.domainName, language)}`,
    `- ${t('hostingStatus')}: ${labelsFor([form.hostingStatus], hostingStatuses, language) || briefText.noValue[language]}`,
    `- ${t('maintenance')}: ${labelsFor([form.maintenance], maintenanceOptions, language) || briefText.noValue[language]}`,
    `- ${t('timeline')}: ${labelsFor([form.timeline], timelines, language) || briefText.noValue[language]}`,
    `- ${t('budget')}: ${labelsFor([form.budget], budgets, language) || briefText.noValue[language]}`,
    `- ${t('launchDate')}: ${valueOrDash(form.launchDate, language)}`,
    '',
    `## ${t('summaryNotes')}`,
    valueOrDash(form.extraNotes, language),
  )

  return lines.join('\n')
}

