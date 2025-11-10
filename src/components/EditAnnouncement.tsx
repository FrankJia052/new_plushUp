import { yupResolver } from "@hookform/resolvers/yup"
import { Button, CircularProgress, FormControl, FormHelperText, FormLabel, Grid, TextField } from "@mui/material"
import { makeStyles } from "@mui/styles";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from 'yup';
// import ImageUploaderContainer from "./ImageUploaderContainer";
import { useDispatch } from "react-redux";
import { sendErrorMessage, sendSuccessMessage } from "../../redux/actions/messageActions";
import { createAnnouncement, updateOneAnnouncementById } from "../../redux/actions/announcementActions";


interface Props {
    currentAnnouncement: any,
    isEdit: boolean,
    paginationParams: any,
}

const schema = yup.object().shape({
    announcementTitle: yup.string().required(),
    announcementContent: yup.string().required()

})

type FormData = yup.InferType<typeof schema>;

const useAnnouncementEditorStyles = makeStyles((theme) => ({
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



const EditAnnouncement: React.FC<Props> = ({ currentAnnouncement, isEdit, paginationParams }) => {

    console.log(`currentAnnouncement`, currentAnnouncement)



    // const [isPosterDirty, setIsPosterDirty] = useState(false)
    // const [posterFile, setPosterFile] = useState<string | null>(null)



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

    const classes = useAnnouncementEditorStyles()

    // const handleImageDrop = (file: any) => {
    //     setIsPosterDirty(true)
    //     setPosterFile(file)
    // }


    const [announcementTitle, setAnnouncementTitle] = useState<string>(isEdit ? currentAnnouncement?.title : '')

    
    const [announcementContent, setAnnouncementContent] = useState<string>(isEdit ? currentAnnouncement?.content : '')


    interface IRuntimeForm {
        [key: string]: any;
    }


    const [isSaving, setIsSaving] = useState(false)


    const onSubmit = () => {
        setIsSaving(true)
        if (isEdit) {
      
        let announcementData = {id: '' ,title: '', content: ''}
        if (currentAnnouncement._id) {
            announcementData.id = currentAnnouncement._id
        }

        if (announcementTitle) {
            announcementData.title = announcementTitle
        }

        if (announcementContent) {
            announcementData.content = announcementContent
        }


            updateOneAnnouncementById(announcementData, paginationParams, onSuccess, onError)(dispatch).then(() => setIsSaving(false))
        } else {

            let announcementDataForCreate = {title: '', content: ''}
       
            if (announcementTitle) {
                announcementDataForCreate.title = announcementTitle
            }
    
            if (announcementContent) {
                announcementDataForCreate.content = announcementContent
            }

            createAnnouncement(announcementDataForCreate, paginationParams,onSuccess, onError)(dispatch).then(() => setIsSaving(false))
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
                                        <TextField {...register('announcementTitle')} required
                                            variant='outlined' margin='normal' fullWidth
                                            label='Announcement Title' name='Announcement Title' size='small'
                                            disabled={isSaving}
                                            value={announcementTitle}
                                            error={Boolean(errors.announcementTitle?.message)}
                                            helperText={errors.announcementTitle?.message}
                                            //    onChange={prizeNameChangeHandler}
                                            onChange={(e) => {
                                                setValue('announcementTitle', e.target.value)
                                                setAnnouncementTitle(e.target.value)
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>

                            <Grid item xs={12} sm={12} md={6}>
                                <Grid container spacing={1}>
                                    <Grid item xs={12}>
                                        <TextField {...register('announcementContent')} required
                                            variant='outlined' margin='normal' fullWidth
                                            label='Announcement Content' name='Announcement Content' size='small'
                                            disabled={isSaving}
                                            value={announcementContent}
                                            error={Boolean(errors.announcementContent?.message)}
                                            helperText={errors.announcementContent?.message}
                                            //    onChange={prizeNameChangeHandler}
                                            onChange={(e) => {
                                                setValue('announcementContent', e.target.value)
                                                setAnnouncementContent(e.target.value)
                                            }}
                                        />
                                    </Grid>
                                </Grid>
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

        </div>
    )
}

export default EditAnnouncement