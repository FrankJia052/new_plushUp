import React, { useState } from 'react';
import {FormHelperText, IconButton, Input, InputAdornment} from '@mui/material';
import { Done } from '@mui/icons-material';

export const CAT_MIN_LENGTH = 2
export const CAT_MAX_LENGTH = 50

type AddCategoryInputProps = {
    id: any
    name: any
    cb: Function
    label: string
    placeholder: string
    disabled: boolean

}

const AddCategoryInput = ({ id, name, cb,
                            label,
                            placeholder,
                            disabled
}: AddCategoryInputProps) => {


  const [fieldValue, setFieldValue] = useState(name)
  const [error, setError] = useState('')
  const [isError, setIsError] = useState(false)

  const onFieldSubmit = (e: any) => {
    e.preventDefault()
    if (fieldValue.trim().length > CAT_MAX_LENGTH
      ||fieldValue.trim().length < CAT_MIN_LENGTH) {
      setIsError(true)
      setError(`${label} should be between 1 and 30 characters`)
    } else {
      cb(id, fieldValue)
      setFieldValue('')
    }
  }

  const handleChange = (e: any) => {
    const {value} = e.target
    if (value.length > CAT_MAX_LENGTH
      || value.length < CAT_MIN_LENGTH) {
      setIsError(true)
      setError(`${label} should be between 1 and 30 characters`)
      setFieldValue(value)
    } else {
      setFieldValue(value)
      setIsError(false)
      setError('')
    }
  }

  return (
    <form onSubmit={onFieldSubmit}>
      <Input fullWidth id="category-field" disabled={disabled}
             name="categoryName" 
             size="small" value={fieldValue}
             onChange={handleChange}
             placeholder={placeholder}
             endAdornment={
               <InputAdornment position="end">
                 <IconButton type='submit'>
                   <Done style={{ color: 'green' }}/>
                 </IconButton>
               </InputAdornment>
             }
      />
      <FormHelperText error={isError}>{error}</FormHelperText>
    </form>
  )
}

export default AddCategoryInput
