import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react'
import { pick, site } from '../../content'
import {
  briefEmail,
  briefSteps,
  briefText,
  brandAssets,
  brandStyles,
  budgets,
  buildBriefSummary,
  contactMethods,
  contentProviders,
  currencies,
  designStyles,
  domainStatuses,
  existingSiteOptions,
  features,
  goals,
  hostingStatuses,
  initialBrief,
  languages,
  loadBrief,
  maintenanceOptions,
  newProduct,
  pages,
  paymentOptions,
  productCategories,
  productCounts,
  projectTypes,
  saveBrief,
  sellsProductsOptions,
  shippingOptions,
  timelines,
  type BriefForm,
  type BriefOption,
  type BriefProduct,
  type BriefTextKey,
} from '../../content/brief'
import { useLanguage } from '../../lib/useLanguage'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Mail,
  Plus,
  Sparkles,
  Trash,
  Whatsapp,
} from '../Icons'

type ArrayKey =
  | 'goals'
  | 'brandAssets'
  | 'brandStyles'
  | 'productCategories'
  | 'shipping'
  | 'payments'
  | 'pages'
  | 'features'
  | 'languages'
  | 'contentProviders'
  | 'designStyles'

type FieldProps = {
  label: string
  htmlFor?: string
  hint?: string
  error?: string
  required?: boolean
  optional?: string
  children: ReactNode
  className?: string
}

function Field({ label, htmlFor, hint, error, required, optional, children, className = '' }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-2 flex items-center gap-1 text-xs font-medium text-slate-300">
        {label}
        {required ? <span className="text-accent-300">*</span> : null}
        {optional ? <span className="text-[10px] font-normal text-slate-500">({optional})</span> : null}
      </label>
      {children}
      {hint ? <p className="mt-1.5 text-[11px] leading-5 text-slate-500">{hint}</p> : null}
      {error ? <p className="mt-1.5 text-[11px] text-red-400">{error}</p> : null}
    </div>
  )
}

type GroupFieldProps = {
  label: string
  hint?: string
  error?: string
  required?: boolean
  optional?: string
  children: ReactNode
  className?: string
}

function GroupField({ label, hint, error, required, optional, children, className = '' }: GroupFieldProps) {
  return (
    <fieldset className={className}>
      <legend className="mb-2 flex items-center gap-1 text-xs font-medium text-slate-300">
        {label}
        {required ? <span className="text-accent-300">*</span> : null}
        {optional ? <span className="text-[10px] font-normal text-slate-500">({optional})</span> : null}
      </legend>
      {children}
      {hint ? <p className="mt-2 text-[11px] leading-5 text-slate-500">{hint}</p> : null}
      {error ? <p className="mt-1.5 text-[11px] text-red-400">{error}</p> : null}
    </fieldset>
  )
}

type OptionGridProps = {
  options: BriefOption[]
  language: 'es' | 'en'
  value?: string
  values?: string[]
  onChange?: (value: string) => void
  onToggle?: (value: string) => void
  multi?: boolean
  columns?: 2 | 3
}

function OptionGrid({
  options,
  language,
  value,
  values,
  onChange,
  onToggle,
  multi = false,
  columns = 2,
}: OptionGridProps) {
  return (
    <div className={`grid gap-2 ${columns === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
      {options.map((option) => {
        const active = multi ? values?.includes(option.value) : value === option.value

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => {
              if (multi) {
                onToggle?.(option.value)
              } else {
                onChange?.(option.value)
              }
            }}
            className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm transition ${
              active
                ? 'border-accent/40 bg-accent/10 text-white'
                : 'border-white/10 bg-white/[0.025] text-slate-300 hover:border-accent/30 hover:bg-white/[0.05]'
            }`}
          >
            {multi ? (
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                  active
                    ? 'border-accent bg-accent text-ink-950'
                    : 'border-white/20 text-transparent'
                }`}
              >
                <Check className="h-3 w-3" />
              </span>
            ) : null}
            <span>{pick(option.label, language)}</span>
          </button>
        )
      })}
    </div>
  )
}

type ProductEditorProps = {
  product: BriefProduct
  index: number
  currency: string
  language: 'es' | 'en'
  t: (key: BriefTextKey) => string
  canRemove: boolean
  onChange: (patch: Partial<BriefProduct>) => void
  onRemove: () => void
}

function ProductEditor({
  product,
  index,
  currency,
  language,
  t,
  canRemove,
  onChange,
  onRemove,
}: ProductEditorProps) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
          {t('product')} {index + 1}
        </p>
        {canRemove ? (
          <button
            type="button"
            onClick={onRemove}
            className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 transition hover:text-red-400"
          >
            <Trash className="h-3.5 w-3.5" />
            {t('removeProduct')}
          </button>
        ) : null}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label={t('productName')} htmlFor={`product-${product.id}-name`} required>
          <input
            id={`product-${product.id}-name`}
            value={product.name}
            onChange={(event) => onChange({ name: event.target.value })}
            placeholder={t('productNamePlaceholder')}
            className="field"
          />
        </Field>

        <Field label={t('productCategory')} htmlFor={`product-${product.id}-category`}>
          <select
            id={`product-${product.id}-category`}
            value={product.category}
            onChange={(event) => onChange({ category: event.target.value })}
            className="field"
          >
            <option value="">{t('selectPlaceholder')}</option>
            {productCategories.map((option) => (
              <option key={option.value} value={option.value}>
                {pick(option.label, language)}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label={`${t('productPrice')} (${currency})`}
          htmlFor={`product-${product.id}-price`}
          required
        >
          <input
            id={`product-${product.id}-price`}
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={product.price}
            onChange={(event) => onChange({ price: event.target.value })}
            placeholder={t('productPricePlaceholder')}
            className="field"
          />
        </Field>

        <Field label={t('productDiscount')} htmlFor={`product-${product.id}-discount`}>
          <input
            id={`product-${product.id}-discount`}
            type="number"
            min="0"
            max="100"
            step="1"
            inputMode="decimal"
            value={product.discount}
            onChange={(event) => onChange({ discount: event.target.value })}
            placeholder={t('productDiscountPlaceholder')}
            className="field"
          />
        </Field>

        <Field
          label={t('productDescription')}
          htmlFor={`product-${product.id}-description`}
          optional={t('optional')}
          className="sm:col-span-2"
        >
          <input
            id={`product-${product.id}-description`}
            value={product.description}
            onChange={(event) => onChange({ description: event.target.value })}
            placeholder={t('productDescriptionPlaceholder')}
            className="field"
          />
        </Field>
      </div>
    </div>
  )
}

export function BriefWizard() {
  const { language } = useLanguage()
  const t = (key: BriefTextKey) => briefText[key][language]
  const [form, setForm] = useState<BriefForm>(loadBrief)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [copied, setCopied] = useState(false)
  const formRef = useRef<HTMLDivElement>(null)

  const total = briefSteps.length
  const currentStep = briefSteps[step]
  const summary = buildBriefSummary(form, language)
  const emailSubject = `${t('summaryTitle')} — ${form.brandName || form.name || ''}`
  const emailHref = `mailto:${briefEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(summary)}`

  useEffect(() => {
    saveBrief(form)
  }, [form])

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const update = <K extends keyof BriefForm>(key: K, value: BriefForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const toggleValue = (key: ArrayKey, value: string) => {
    setForm((current) => {
      const values = current[key]
      return {
        ...current,
        [key]: values.includes(value)
          ? values.filter((item) => item !== value)
          : [...values, value],
      }
    })
  }

  const updateProduct = (id: string, patch: Partial<BriefProduct>) => {
    setForm((current) => ({
      ...current,
      products: current.products.map((product) =>
        product.id === id ? { ...product, ...patch } : product,
      ),
    }))
  }

  const addProduct = () => {
    setForm((current) => ({ ...current, products: [...current.products, newProduct()] }))
  }

  const removeProduct = (id: string) => {
    setForm((current) => ({
      ...current,
      products:
        current.products.length > 1
          ? current.products.filter((product) => product.id !== id)
          : [newProduct()],
    }))
  }

  const validateStep = (index: number): Record<string, string> => {
    const nextErrors: Record<string, string> = {}

    if (index === 0) {
      if (!form.name.trim()) nextErrors.name = t('errorRequired')
      if (!form.email.trim() && !form.phone.trim()) nextErrors.contact = t('errorContact')
      if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = t('errorEmail')
      }
    }

    if (index === 1) {
      if (!form.projectType) nextErrors.projectType = t('errorRequired')
      if (form.goals.length === 0) nextErrors.goals = t('errorRequired')
    }

    if (index === 2) {
      if (!form.brandName.trim()) nextErrors.brandName = t('errorRequired')
      if (!form.brandDescription.trim()) nextErrors.brandDescription = t('errorRequired')
    }

    if (index === 3) {
      if (!form.sellsProducts) nextErrors.sellsProducts = t('errorRequired')
      if (form.sellsProducts === 'yes' && !form.productsLater) {
        const validProduct = form.products.some(
          (product) => product.name.trim() && product.price.trim(),
        )
        if (!validProduct) nextErrors.products = t('errorProduct')
      }
    }

    if (index === total - 1 && !form.consent) {
      nextErrors.consent = t('errorConsent')
    }

    return nextErrors
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (step >= total - 1) return

    const nextErrors = validateStep(step)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      scrollToForm()
      return
    }

    setErrors({})
    setStep((current) => Math.min(current + 1, total - 1))
    window.setTimeout(scrollToForm, 50)
  }

  const goBack = () => {
    setStep((current) => Math.max(0, current - 1))
    setErrors({})
    window.setTimeout(scrollToForm, 50)
  }

  const goToStep = (index: number) => {
    setStep(index)
    setErrors({})
    window.setTimeout(scrollToForm, 50)
  }

  const handleWhatsApp = () => {
    const nextErrors = validateStep(total - 1)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const url = `${site.whatsapp}?text=${encodeURIComponent(summary)}`
    const link = document.createElement('a')
    link.href = url
    link.target = '_blank'
    link.rel = 'noreferrer'
    link.click()
  }

  const handleEmail = () => {
    const nextErrors = validateStep(total - 1)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    window.location.assign(emailHref)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setErrors({ copy: t('errorCopy') })
    }
  }

  const reset = () => {
    if (!window.confirm(t('resetConfirm'))) return
    window.localStorage.removeItem('aj:brief')
    setForm(initialBrief)
    setStep(0)
    setErrors({})
    setCopied(false)
    window.setTimeout(scrollToForm, 50)
  }

  const renderContact = () => (
    <div className="grid gap-5 sm:grid-cols-2">
      <Field label={t('name')} htmlFor="brief-name" required error={errors.name}>
        <input
          id="brief-name"
          value={form.name}
          onChange={(event) => update('name', event.target.value)}
          placeholder={t('namePlaceholder')}
          autoComplete="name"
          className="field"
        />
      </Field>

      <Field label={t('email')} htmlFor="brief-email" error={errors.email}>
        <input
          id="brief-email"
          type="email"
          value={form.email}
          onChange={(event) => update('email', event.target.value)}
          placeholder={t('emailPlaceholder')}
          autoComplete="email"
          className="field"
        />
      </Field>

      <Field label={t('phone')} htmlFor="brief-phone" error={errors.contact}>
        <input
          id="brief-phone"
          type="tel"
          value={form.phone}
          onChange={(event) => update('phone', event.target.value)}
          placeholder={t('phonePlaceholder')}
          autoComplete="tel"
          className="field"
        />
      </Field>

      <GroupField label={t('preferredContact')}>
        <OptionGrid
          options={contactMethods}
          language={language}
          value={form.preferredContact}
          onChange={(value) => update('preferredContact', value)}
        />
      </GroupField>

      <Field label={t('country')} htmlFor="brief-country" optional={t('optional')}>
        <input
          id="brief-country"
          value={form.country}
          onChange={(event) => update('country', event.target.value)}
          placeholder={t('countryPlaceholder')}
          autoComplete="country-name"
          className="field"
        />
      </Field>

      <Field label={t('city')} htmlFor="brief-city" optional={t('optional')}>
        <input
          id="brief-city"
          value={form.city}
          onChange={(event) => update('city', event.target.value)}
          placeholder={t('cityPlaceholder')}
          autoComplete="address-level2"
          className="field"
        />
      </Field>
    </div>
  )

  const renderProject = () => (
    <div className="space-y-6">
      <GroupField label={t('projectType')} required error={errors.projectType}>
        <OptionGrid
          options={projectTypes}
          language={language}
          value={form.projectType}
          onChange={(value) => update('projectType', value)}
        />
      </GroupField>

      <GroupField label={t('goals')} required error={errors.goals}>
        <OptionGrid
          options={goals}
          language={language}
          multi
          values={form.goals}
          onToggle={(value) => toggleValue('goals', value)}
        />
      </GroupField>

      <Field label={t('projectDescription')} htmlFor="brief-project-description">
        <textarea
          id="brief-project-description"
          value={form.projectDescription}
          onChange={(event) => update('projectDescription', event.target.value)}
          placeholder={t('projectDescriptionPlaceholder')}
          rows={4}
          className="field resize-y"
        />
      </Field>

      <GroupField label={t('existingSite')}>
        <OptionGrid
          options={existingSiteOptions}
          language={language}
          value={form.existingSite}
          onChange={(value) => update('existingSite', value)}
        />
      </GroupField>

      {form.existingSite === 'yes' ? (
        <Field label={t('existingUrl')} htmlFor="brief-existing-url">
          <input
            id="brief-existing-url"
            type="url"
            value={form.existingUrl}
            onChange={(event) => update('existingUrl', event.target.value)}
            placeholder={t('existingUrlPlaceholder')}
            className="field"
          />
        </Field>
      ) : null}

      <Field label={t('socialLinks')} htmlFor="brief-social" optional={t('optional')}>
        <textarea
          id="brief-social"
          value={form.socialLinks}
          onChange={(event) => update('socialLinks', event.target.value)}
          placeholder={t('socialPlaceholder')}
          rows={3}
          className="field resize-y"
        />
      </Field>
    </div>
  )

  const renderBrand = () => (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t('brandName')} htmlFor="brief-brand-name" required error={errors.brandName}>
          <input
            id="brief-brand-name"
            value={form.brandName}
            onChange={(event) => update('brandName', event.target.value)}
            placeholder={t('brandNamePlaceholder')}
            className="field"
          />
        </Field>

        <Field label={t('brandColors')} htmlFor="brief-brand-colors" optional={t('optional')}>
          <input
            id="brief-brand-colors"
            value={form.brandColors}
            onChange={(event) => update('brandColors', event.target.value)}
            placeholder={t('brandColorsPlaceholder')}
            className="field"
          />
        </Field>
      </div>

      <Field
        label={t('brandDescription')}
        htmlFor="brief-brand-description"
        required
        error={errors.brandDescription}
      >
        <textarea
          id="brief-brand-description"
          value={form.brandDescription}
          onChange={(event) => update('brandDescription', event.target.value)}
          placeholder={t('brandDescriptionPlaceholder')}
          rows={3}
          className="field resize-y"
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t('audience')} htmlFor="brief-audience" optional={t('optional')}>
          <textarea
            id="brief-audience"
            value={form.audience}
            onChange={(event) => update('audience', event.target.value)}
            placeholder={t('audiencePlaceholder')}
            rows={3}
            className="field resize-y"
          />
        </Field>

        <Field label={t('competitors')} htmlFor="brief-competitors" optional={t('optional')}>
          <textarea
            id="brief-competitors"
            value={form.competitors}
            onChange={(event) => update('competitors', event.target.value)}
            placeholder={t('competitorsPlaceholder')}
            rows={3}
            className="field resize-y"
          />
        </Field>
      </div>

      <GroupField label={t('brandAssets')} optional={t('optional')}>
        <OptionGrid
          options={brandAssets}
          language={language}
          multi
          values={form.brandAssets}
          onToggle={(value) => toggleValue('brandAssets', value)}
        />
      </GroupField>

      <GroupField label={t('brandStyles')} optional={t('optional')}>
        <OptionGrid
          options={brandStyles}
          language={language}
          multi
          values={form.brandStyles}
          onToggle={(value) => toggleValue('brandStyles', value)}
        />
      </GroupField>

      <Field label={t('brandAssetsNotes')} htmlFor="brief-brand-notes" optional={t('optional')}>
        <textarea
          id="brief-brand-notes"
          value={form.brandAssetsNotes}
          onChange={(event) => update('brandAssetsNotes', event.target.value)}
          placeholder={t('brandAssetsNotesPlaceholder')}
          rows={3}
          className="field resize-y"
        />
      </Field>
    </div>
  )

  const renderProducts = () => (
    <div className="space-y-6">
      <GroupField label={t('sellsProducts')} required error={errors.sellsProducts}>
        <OptionGrid
          options={sellsProductsOptions}
          language={language}
          value={form.sellsProducts}
          onChange={(value) => update('sellsProducts', value)}
        />
      </GroupField>

      {form.sellsProducts === 'no' ? (
        <p className="rounded-xl border border-accent/15 bg-accent/5 p-4 text-sm leading-6 text-slate-300">
          {t('productsNoNote')}
        </p>
      ) : null}

      {form.sellsProducts === 'yes' ? (
        <>
          <GroupField label={t('productCategories')} optional={t('optional')}>
            <OptionGrid
              options={productCategories}
              language={language}
              multi
              values={form.productCategories}
              onToggle={(value) => toggleValue('productCategories', value)}
            />
          </GroupField>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t('productCount')} htmlFor="brief-product-count">
              <select
                id="brief-product-count"
                value={form.productCount}
                onChange={(event) => update('productCount', event.target.value)}
                className="field"
              >
                <option value="">{t('selectPlaceholder')}</option>
                {productCounts.map((option) => (
                  <option key={option.value} value={option.value}>
                    {pick(option.label, language)}
                  </option>
                ))}
              </select>
            </Field>

            <Field label={t('currency')} htmlFor="brief-currency">
              <select
                id="brief-currency"
                value={form.currency}
                onChange={(event) => update('currency', event.target.value)}
                className="field"
              >
                {currencies.map((option) => (
                  <option key={option.value} value={option.value}>
                    {pick(option.label, language)}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label={t('generalDiscount')}
              htmlFor="brief-general-discount"
              hint={t('discountNotes')}
            >
              <input
                id="brief-general-discount"
                type="number"
                min="0"
                max="100"
                step="1"
                inputMode="decimal"
                value={form.generalDiscount}
                onChange={(event) => update('generalDiscount', event.target.value)}
                placeholder={t('generalDiscountPlaceholder')}
                className="field"
              />
            </Field>

            <Field label={t('discountNotes')} htmlFor="brief-discount-notes">
              <input
                id="brief-discount-notes"
                value={form.discountNotes}
                onChange={(event) => update('discountNotes', event.target.value)}
                placeholder={t('discountNotesPlaceholder')}
                className="field"
              />
            </Field>
          </div>

          <div className="space-y-3">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium text-slate-300">{t('productListTitle')}</p>
                <p className="mt-1 text-[11px] leading-5 text-slate-500">{t('productListHelp')}</p>
              </div>
              <button type="button" onClick={addProduct} className="btn-secondary px-4 py-2 text-xs">
                <Plus className="h-4 w-4" />
                {t('addProduct')}
              </button>
            </div>

            {form.productsLater ? (
              <p className="rounded-xl border border-white/10 bg-white/[0.025] p-4 text-sm text-slate-400">
                {t('productsLaterNote')}
              </p>
            ) : (
              <div className="space-y-3">
                {form.products.map((product, index) => (
                  <ProductEditor
                    key={product.id}
                    product={product}
                    index={index}
                    currency={form.currency}
                    language={language}
                    t={t}
                    canRemove={form.products.length > 1}
                    onChange={(patch) => updateProduct(product.id, patch)}
                    onRemove={() => removeProduct(product.id)}
                  />
                ))}
              </div>
            )}

            {errors.products ? <p className="text-[11px] text-red-400">{errors.products}</p> : null}

            <label className="flex items-start gap-3 text-sm text-slate-300">
              <input
                type="checkbox"
                checked={form.productsLater}
                onChange={(event) => update('productsLater', event.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-white/20 bg-white/5 accent-emerald-500"
              />
              <span>{t('productsLater')}</span>
            </label>
          </div>

          <GroupField label={t('shipping')} optional={t('optional')}>
            <OptionGrid
              options={shippingOptions}
              language={language}
              multi
              values={form.shipping}
              onToggle={(value) => toggleValue('shipping', value)}
            />
          </GroupField>

          <GroupField label={t('payments')} optional={t('optional')}>
            <OptionGrid
              options={paymentOptions}
              language={language}
              multi
              values={form.payments}
              onToggle={(value) => toggleValue('payments', value)}
            />
          </GroupField>
        </>
      ) : null}
    </div>
  )

  const renderPages = () => (
    <div className="space-y-6">
      <GroupField label={t('pages')} hint={t('pagesHelp')}>
        <OptionGrid
          options={pages}
          language={language}
          multi
          columns={3}
          values={form.pages}
          onToggle={(value) => toggleValue('pages', value)}
        />
      </GroupField>

      <GroupField label={t('features')}>
        <OptionGrid
          options={features}
          language={language}
          multi
          columns={3}
          values={form.features}
          onToggle={(value) => toggleValue('features', value)}
        />
      </GroupField>

      <GroupField label={t('languages')}>
        <OptionGrid
          options={languages}
          language={language}
          multi
          values={form.languages}
          onToggle={(value) => toggleValue('languages', value)}
        />
      </GroupField>
    </div>
  )

  const renderContent = () => (
    <div className="space-y-6">
      <GroupField label={t('contentProviders')} optional={t('optional')}>
        <OptionGrid
          options={contentProviders}
          language={language}
          multi
          values={form.contentProviders}
          onToggle={(value) => toggleValue('contentProviders', value)}
        />
      </GroupField>

      <Field label={t('contentNotes')} htmlFor="brief-content-notes" optional={t('optional')}>
        <textarea
          id="brief-content-notes"
          value={form.contentNotes}
          onChange={(event) => update('contentNotes', event.target.value)}
          placeholder={t('contentNotesPlaceholder')}
          rows={3}
          className="field resize-y"
        />
      </Field>

      <Field label={t('seoKeywords')} htmlFor="brief-seo" optional={t('optional')}>
        <input
          id="brief-seo"
          value={form.seoKeywords}
          onChange={(event) => update('seoKeywords', event.target.value)}
          placeholder={t('seoKeywordsPlaceholder')}
          className="field"
        />
      </Field>

      <GroupField label={t('designStyles')} optional={t('optional')}>
        <OptionGrid
          options={designStyles}
          language={language}
          multi
          values={form.designStyles}
          onToggle={(value) => toggleValue('designStyles', value)}
        />
      </GroupField>

      <Field label={t('designNotes')} htmlFor="brief-design-notes" optional={t('optional')}>
        <textarea
          id="brief-design-notes"
          value={form.designNotes}
          onChange={(event) => update('designNotes', event.target.value)}
          placeholder={t('designNotesPlaceholder')}
          rows={3}
          className="field resize-y"
        />
      </Field>

      <Field label={t('inspiration')} htmlFor="brief-inspiration" optional={t('optional')}>
        <textarea
          id="brief-inspiration"
          value={form.inspiration}
          onChange={(event) => update('inspiration', event.target.value)}
          placeholder={t('inspirationPlaceholder')}
          rows={3}
          className="field resize-y"
        />
      </Field>
    </div>
  )

  const renderTechnical = () => (
    <div className="space-y-6">
      <GroupField label={t('domainStatus')}>
        <OptionGrid
          options={domainStatuses}
          language={language}
          value={form.domainStatus}
          onChange={(value) => update('domainStatus', value)}
        />
      </GroupField>

      {form.domainStatus === 'have' || form.domainStatus === 'need' ? (
        <Field label={t('domainName')} htmlFor="brief-domain-name" optional={t('optional')}>
          <input
            id="brief-domain-name"
            value={form.domainName}
            onChange={(event) => update('domainName', event.target.value)}
            placeholder={t('domainNamePlaceholder')}
            className="field"
          />
        </Field>
      ) : null}

      <GroupField label={t('hostingStatus')}>
        <OptionGrid
          options={hostingStatuses}
          language={language}
          value={form.hostingStatus}
          onChange={(value) => update('hostingStatus', value)}
        />
      </GroupField>

      <GroupField label={t('maintenance')}>
        <OptionGrid
          options={maintenanceOptions}
          language={language}
          value={form.maintenance}
          onChange={(value) => update('maintenance', value)}
        />
      </GroupField>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t('timeline')} htmlFor="brief-timeline">
          <select
            id="brief-timeline"
            value={form.timeline}
            onChange={(event) => update('timeline', event.target.value)}
            className="field"
          >
            <option value="">{t('selectPlaceholder')}</option>
            {timelines.map((option) => (
              <option key={option.value} value={option.value}>
                {pick(option.label, language)}
              </option>
            ))}
          </select>
        </Field>

        <Field label={t('budget')} htmlFor="brief-budget">
          <select
            id="brief-budget"
            value={form.budget}
            onChange={(event) => update('budget', event.target.value)}
            className="field"
          >
            <option value="">{t('selectPlaceholder')}</option>
            {budgets.map((option) => (
              <option key={option.value} value={option.value}>
                {pick(option.label, language)}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label={t('launchDate')} htmlFor="brief-launch-date" optional={t('optional')}>
        <input
          id="brief-launch-date"
          type="date"
          value={form.launchDate}
          onChange={(event) => update('launchDate', event.target.value)}
          className="field"
        />
      </Field>

      <Field label={t('extraNotes')} htmlFor="brief-extra-notes" optional={t('optional')}>
        <textarea
          id="brief-extra-notes"
          value={form.extraNotes}
          onChange={(event) => update('extraNotes', event.target.value)}
          placeholder={t('extraNotesPlaceholder')}
          rows={4}
          className="field resize-y"
        />
      </Field>
    </div>
  )

  const renderReview = () => (
    <div className="space-y-6">
      <div>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-white">{t('summary')}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => goToStep(0)} className="btn-ghost px-2 py-1.5 text-xs">
              {t('edit')}
            </button>
            <button type="button" onClick={reset} className="btn-ghost px-2 py-1.5 text-xs">
              {t('reset')}
            </button>
          </div>
        </div>

        <pre className="mt-3 max-h-[420px] overflow-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-ink-900/40 p-4 font-mono text-[11px] leading-5 text-slate-300">
          {summary}
        </pre>
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm leading-6 text-slate-300">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(event) => {
              update('consent', event.target.checked)
              if (event.target.checked) {
                setErrors((current) => {
                  const next = { ...current }
                  delete next.consent
                  return next
                })
              }
            }}
            className="mt-1 h-4 w-4 rounded border-white/20 bg-white/5 accent-emerald-500"
          />
          <span>{t('consent')}</span>
        </label>
        {errors.consent ? <p className="mt-2 text-[11px] text-red-400">{errors.consent}</p> : null}
        <p className="mt-2 text-[11px] leading-5 text-slate-500">{t('consentHelp')}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={handleWhatsApp} className="btn-primary w-full">
          <Whatsapp className="h-4 w-4" />
          {t('sendWhatsApp')}
        </button>
        <button type="button" onClick={handleEmail} className="btn-secondary w-full">
          <Mail className="h-4 w-4" />
          {t('sendEmail')}
        </button>
      </div>

      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="button" onClick={handleCopy} className="btn-ghost px-2 py-1.5 text-xs">
          <Copy className="h-4 w-4" />
          {copied ? t('copied') : t('copySummary')}
        </button>
        {errors.copy ? <p className="text-[11px] text-red-400">{errors.copy}</p> : null}
      </div>

      <p className="text-[11px] leading-5 text-slate-500">{t('sendNote')}</p>
    </div>
  )

  const renderStep = () => {
    if (step === 0) return renderContact()
    if (step === 1) return renderProject()
    if (step === 2) return renderBrand()
    if (step === 3) return renderProducts()
    if (step === 4) return renderPages()
    if (step === 5) return renderContent()
    if (step === 6) return renderTechnical()
    return renderReview()
  }

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-[230px_1fr] lg:items-start">
      <aside className="hidden lg:block">
        <div className="card sticky top-24 p-4">
          <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.12em] text-accent-300">
            <Sparkles className="h-3.5 w-3.5" />
            {t('saved')}
          </div>
          <nav className="mt-4 space-y-1" aria-label={t('summaryTitle')}>
            {briefSteps.map((item, index) => {
              const active = index === step
              const completed = index < step

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToStep(index)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-xs transition ${
                    active
                      ? 'bg-accent/10 text-white'
                      : completed
                        ? 'text-slate-300 hover:bg-white/5'
                        : 'text-slate-500 hover:bg-white/5'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] ${
                      active
                        ? 'border-accent/40 bg-accent/15 text-accent-300'
                        : completed
                          ? 'border-accent/30 bg-accent/10 text-accent-300'
                          : 'border-white/10 text-slate-500'
                    }`}
                  >
                    {completed ? <Check className="h-3 w-3" /> : index + 1}
                  </span>
                  <span>{pick(item.title, language)}</span>
                </button>
              )
            })}
          </nav>
        </div>
      </aside>

      <div>
        <div className="mb-4 lg:hidden">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-slate-500">
            <span>
              {t('step')} {step + 1} / {total}
            </span>
            <span>{pick(currentStep.title, language)}</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${((step + 1) / total) * 100}%` }}
            />
          </div>
        </div>

        <div ref={formRef} className="card scroll-mt-24 p-5 sm:p-7">
          <p className="eyebrow">
            {t('step')} {step + 1} / {total}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {pick(currentStep.title, language)}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            {pick(currentStep.description, language)}
          </p>

          {Object.keys(errors).length > 0 ? (
            <div className="mt-4 rounded-xl border border-red-400/20 bg-red-400/5 p-3 text-xs text-red-400">
              {t('errorFix')}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-6" noValidate>
            {renderStep()}

            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-white/5 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {step > 0 ? (
                  <button type="button" onClick={goBack} className="btn-secondary px-4 py-2 text-xs">
                    <ArrowLeft className="h-4 w-4" />
                    {t('back')}
                  </button>
                ) : null}
              </div>

              {step < total - 1 ? (
                <button type="submit" className="btn-primary px-4 py-2 text-xs">
                  {step === total - 2 ? t('review') : t('next')}
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
