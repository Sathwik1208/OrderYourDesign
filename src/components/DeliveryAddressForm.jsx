const addressFields = [
  { name: 'fullName', label: 'Full name', required: true, autoComplete: 'name' },
  { name: 'mobile', label: 'Mobile number', required: true, inputMode: 'numeric', autoComplete: 'tel' },
  { name: 'email', label: 'Email address', required: true, type: 'email', autoComplete: 'email' },
  { name: 'pinCode', label: 'PIN code', required: true, inputMode: 'numeric', autoComplete: 'postal-code' },
  { name: 'state', label: 'State', required: true, autoComplete: 'address-level1' },
  { name: 'city', label: 'City', required: true, autoComplete: 'address-level2' },
  { name: 'house', label: 'House / flat / building number', required: true, wide: true, autoComplete: 'address-line1' },
  { name: 'street', label: 'Street / area', required: true, wide: true, autoComplete: 'address-line2' },
  { name: 'landmark', label: 'Landmark', wide: true, autoComplete: 'off' },
]

export function DeliveryAddressForm({ values, errors, onChange }) {
  return <section className="checkout-card"><p className="eyebrow">01 / Delivery</p><h2>Where should we send it?</h2><div className="delivery-grid">{addressFields.map((field) => <label className={`delivery-field${field.wide ? ' delivery-wide' : ''}`} key={field.name}>{field.label}{field.required && <span> *</span>}<input name={field.name} type={field.type || 'text'} inputMode={field.inputMode} autoComplete={field.autoComplete} value={values[field.name] || ''} onChange={(event) => onChange(field.name, event.target.value)} aria-invalid={Boolean(errors[field.name])} aria-describedby={errors[field.name] ? `${field.name}-error` : undefined} />{errors[field.name] && <small id={`${field.name}-error`} role="alert">{errors[field.name]}</small>}</label>)}</div><label className="delivery-field address-type-field">Address type<select value={values.addressType || 'Home'} onChange={(event) => onChange('addressType', event.target.value)}><option>Home</option><option>Work</option><option>Other</option></select></label></section>
}
