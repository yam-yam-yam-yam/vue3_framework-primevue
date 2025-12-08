export const inputValidate = (fields, validators) => {
  const filteredValidators = Object.keys(validators.fn).filter(key =>
    Object.keys(fields).includes(key)
  )
  const errorField = filteredValidators.find(v => {
    return validators.fn[v](fields[v], fields)
  })
  const errorClass = document.querySelector(
    `input.${validators.class[errorField]}, .${validators.class[errorField]} input`
  )
  if (errorClass) {
    errorClass.focus()
    return false
  }
  return true
}
