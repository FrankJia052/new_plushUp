import { yupResolver } from "@hookform/resolvers/yup"
import { Autocomplete, AutocompleteRenderInputParams, Button, CircularProgress, FormControl, FormHelperText, FormLabel, Grid, IconButton, InputAdornment, InputLabel, Select, TextField, Tooltip } from "@mui/material"
import { makeStyles } from "@mui/styles";
import { ReactNode, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from 'yup';
import ImageUploaderContainer from "./ImageUploaderContainer";
import { useDispatch } from "react-redux";
import { sendErrorMessage, sendSuccessMessage } from "../../redux/actions/messageActions";
import { createPrize, editPrize, fetchAllPrizeOnSuccess } from "../../redux/actions/prizeActions";
import { InfoOutlined } from "@mui/icons-material";
import DraggableDialog from "./DraggableDialog";
import { addPrizeCategory, deleteCategoryNameById, fetchAllCategoryNameByTypePrize, updateCategoryNameById } from "../../redux/actions/categoryActions";
import CategoryManager from "./CategoryManager";
import usePagination from "@mui/material/usePagination/usePagination";


interface Props {
    currentPrize: any,
    isEdit: boolean,
    allPrizeCategoryName: any,
    paginationParams: any,
}

const schema = yup.object().shape({
    prizeName: yup.string().required(),
    prizeDescription: yup.string().required(),
    prizeValue: yup.string().required(),
    // categoryNamesByPrize: yup.string().required(),
    file: yup.string().required()
})

type FormData = yup.InferType<typeof schema>;

const useCourseEditorStyles = makeStyles((theme) => ({
    paper: {
        padding: '2rem',
        marginBottom: '2rem'
    },
    formControl: {
        margin: '12px 0 8px'
    },
    fileInput: {
        marginBottom: '2rem',
        '& label': {
            cursor: 'pointer',
        },
        '& input': {
            display: 'none'
        }
    },
    description: {
        '& .ck-editor__editable_inline': {
            minHeight: '350px'
        }
    },
    submitButton: {
        marginTop: '1rem',
        '& button': {
            backgroundColor: 'lightblue',
            minWidth: '200px',
            '&:hover': {
                backgroundColor: 'lightblue',
            }
        }
    },
    wrapper: {
        position: 'relative',
    },
    buttonProgress: {
        color: 'lightgreen',
        position: 'absolute',
        top: '50%',
        left: '50%',
        marginTop: -12,
        marginLeft: -12,
    }
}))


interface CategoryType {
    _id: string
    name: string
    type: string
    createdAt?: string
    updatedAt?: string
    __v?: number
  }
  

const EditPrize: React.FC<Props> = ({ currentPrize, isEdit, allPrizeCategoryName, paginationParams }) => {


    const [catEditorOpen, setCatEditorOpen] = useState(false)



    const [isPosterDirty, setIsPosterDirty] = useState(false)
    const [posterFile, setPosterFile] = useState<string | null>(null)



    const dispatch = useDispatch()
    const onSuccess = (msg: any) => {
        sendSuccessMessage(dispatch, msg)
    }

    const onError = (msg: any) => {
        sendErrorMessage(dispatch, msg)
    }

    const { register, handleSubmit, formState: { errors }, setError, setValue } = useForm<FormData>({
        resolver: yupResolver(schema),
        reValidateMode: 'onChange'
    })

    const classes = useCourseEditorStyles()

    const handleImageDrop = (file: any) => {
        setIsPosterDirty(true)
        setPosterFile(file)
    }




    const [prizeName, setPrizeName] = useState<string >(isEdit ? currentPrize?.prizeName : '')
    const [prizeDescription, setPrizeDescription] = useState<string >(isEdit ? currentPrize?.description : '')
    const [prizeValue, setPrizeValue] = useState<string>(isEdit ? currentPrize?.value : '')
    const [prizeCategory, setPrizeCategory] = useState<any>(isEdit ? currentPrize?.category : null)

    const handleCategoryEditorClose = () => {
        // see if current category id exists in the list of categories
        // if it doesn't, set selected to null
        const cat = allPrizeCategoryName.find((c: any) => c._id === prizeCategory?._id)
        if (!cat) {
            setPrizeCategory(null)
        }
        setCatEditorOpen(false)
    }

   

    


    



    interface IRuntimeForm {
        [key: string]: any;
    }


    const [isSaving, setIsSaving] = useState(false)


    const onSubmit = () => {
        setIsSaving(true)
        const prizeData = new FormData()
        if (currentPrize._id) {
            prizeData.append('id', currentPrize._id)
        }
        if (!!posterFile) {
            prizeData.append('image', posterFile)

        }

        if (prizeName) {
            prizeData.append('prizeName', prizeName)
        }

        if (prizeDescription) {
            prizeData.append('description', prizeDescription)
        }

        if (prizeValue) {
            prizeData.append('value', prizeValue)
        }

        if (prizeCategory?._id) {
            prizeData.append('category', prizeCategory._id)
        }
        if (isPosterDirty) {
            if (!posterFile || (posterFile && (posterFile.length === 0))) {
                return;
            }
        }



        if (isEdit) {
            editPrize(prizeData, paginationParams, onSuccess, onError)(dispatch).then(() => setIsSaving(false))
        } else {
            createPrize(prizeData, paginationParams, onSuccess, onError)(dispatch).then(() => setIsSaving(false))
        }
    }



    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Grid container justifyContent='center' spacing={2}>
                    <Grid item xs={12}>
                        <FormControl fullWidth>
                            <FormLabel component='legend'>Basic Information</FormLabel>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12}>
                        <Grid container spacing={2} direction={'row'}>
                            <Grid item xs={12} sm={12} md={6}>
                                <Grid container spacing={1}>
                                    <Grid item xs={12}>
                                        <TextField {...register('prizeName')} required
                                            variant='outlined' margin='normal' fullWidth
                                            label='Prize Name' name='Prize Name' size='small'
                                            disabled={isSaving}
                                            value={prizeName || ""}
                                            error={Boolean(errors.prizeName?.message)}
                                            helperText={errors.prizeName?.message}
                                            //    onChange={prizeNameChangeHandler}
                                            onChange={(e) => {
                                                setValue('prizeName', e.target.value)
                                                setPrizeName(e.target.value)
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>

                            <Grid item xs={12} sm={12} md={6}>
                                <Grid container spacing={1}>
                                    <Grid item xs={12}>
                                        <TextField {...register('prizeDescription')} required
                                            variant='outlined' margin='normal' fullWidth
                                            label='Prize Description' name='Prize Description' size='small'
                                            disabled={isSaving}
                                            value={prizeDescription || ""}
                                            error={Boolean(errors.prizeDescription?.message)}
                                            helperText={errors.prizeDescription?.message}
                                            //    onChange={prizeNameChangeHandler}
                                            onChange={(e) => {
                                                setValue('prizeDescription', e.target.value)
                                                setPrizeDescription(e.target.value)
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>

                            <Grid item xs={12} sm={12} md={6}>
                                <Grid container spacing={1}>
                                    <Grid item xs={12}>
                                        <TextField {...register('prizeValue')} required
                                        type="number"
                                            variant='outlined' margin='normal' fullWidth
                                            label='Prize Value' name='Prize Value' size='small'
                                            disabled={isSaving}
                                            value={prizeValue || 0}
                                            error={Boolean(errors.prizeValue?.message)}
                                            helperText={errors.prizeValue?.message}
                                            //    onChange={prizeNameChangeHandler}
                                            onChange={(e) => {
                                                setValue('prizeValue', e.target.value)
                                                setPrizeValue(e.target.value)
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>




                            {/* autocomplete */}

                            <Grid item xs={12} sm={12} md={6}>
                                <FormControl fullWidth required className={classes.formControl}>
                                <Autocomplete
                                  disabled={isSaving}
                                  disableClearable
                                  noOptionsText='Category not found. Press Enter to add.'
                                  autoSelect
                                  options={allPrizeCategoryName}
                                  getOptionLabel={(option) => `${option._id}. ${option.name}`}
                                  isOptionEqualToValue={(option, value) => option._id === value._id}
                                  value={prizeCategory}
                                  onChange={(e: any, v: any) => setPrizeCategory(v)}
                                  renderInput={(params) => <TextField {...params} label="Category" 
                                  InputProps={{
                                    ...params.InputProps,
                                    endAdornment: <div style={{cursor: 'pointer'}}><InputAdornment position='end' > <Tooltip title='Category Management' placement='top'>
                                    <IconButton
                            
                                        size='small'
                                        onClick={() => setCatEditorOpen(true)}
                                        color='primary'>
                                        <InfoOutlined />
                                    </IconButton>
                                </Tooltip>    </InputAdornment> </div>
                                }}
                                />}
                                />


                                       
                                     
                              
                                </FormControl>
                            </Grid>




                         
                       



                            <Grid item xs={12} sm={12} md={6}>
                                <FormControl {...register('file')} fullWidth className={classes.fileInput} required
                                    error={Boolean(errors.file?.message)}>
                                    <FormLabel component='legend'>Prize Image</FormLabel>
                                    <ImageUploaderContainer
                                        // disabled={isSaving}
                                        onImageDrop={handleImageDrop}
                                        initialImage={currentPrize?.image} />
                                    <FormHelperText error={Boolean(errors.file?.message)}>
                                        {errors.file?.message ? errors.file?.message : 'JPG or PNG format, max 5M'}
                                    </FormHelperText>
                                </FormControl>
                            </Grid>


                            <Grid container spacing={3} justifyContent='space-evenly' alignItems='center'
                                className={classes.submitButton}>

                                <Grid item>
                                    <div className={classes.wrapper}>
                                        <Button type="submit" >
                                            {!isSaving ? (isEdit ? 'SUBMIT' : 'CREATE') : `SAVING...`}
                                        </Button>
                                        {isSaving && <CircularProgress size={24} className={classes.buttonProgress} />}
                                    </div>
                                </Grid>
                            </Grid>

                        </Grid>
                    </Grid>
                </Grid>


            </form>

            {/* draggable dialog */}

            <DraggableDialog open={catEditorOpen} onClose={handleCategoryEditorClose}
                             title='Category Manager' isLoaded={catEditorOpen}  isFS={false}
                             fSHash={false}> 
                <CategoryManager
                    allCategories1={allPrizeCategoryName}
                    fetchCategoryAction={fetchAllCategoryNameByTypePrize}
                    addCategoryAction={addPrizeCategory}
                    deleteCategoryAction={deleteCategoryNameById}
                    updateCategoryAction={updateCategoryNameById}
                    titleName='Category Manager'
                />
                
            </DraggableDialog>

        </div>
    )
}

export default EditPrize