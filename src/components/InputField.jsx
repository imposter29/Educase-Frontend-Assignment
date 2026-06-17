function InputField({
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  required = false,
  name,
}) {
  return (
    <div className="relative mb-5">
      <label
        htmlFor={name}
        className="absolute -top-2 left-3 bg-popx-bg px-1 text-[13px] font-normal text-popx-purple"
      >
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        className="w-full rounded-md border border-popx-grey bg-white px-3 py-2.5 text-sm text-popx-dark placeholder:text-gray-400 focus:border-popx-purple focus:outline-none"
      />
    </div>
  )
}

export default InputField
