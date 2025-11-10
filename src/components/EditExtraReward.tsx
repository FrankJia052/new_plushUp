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
import { createExtraReward } from "../../redux/actions/extraRewardActions";



const schema = yup.object().shape({
    // extraRewardId: yup.string().required(),
    year: yup.number().required(),
    month: yup.number().required(),
    extraRewardToken: yup.number().required(),
    daysForRewards: yup.number().required(),

})

type FormData = yup.InferType<typeof schema>;

const useExtraRewardtEditorStyles = makeStyles((theme) => ({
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



const EditExtraReward: React.FC<{currentExtraReward: any, isEdit: boolean }> = ({
    currentExtraReward,
     isEdit }) => {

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

    const classes = useExtraRewardtEditorStyles()

    // const handleImageDrop = (file: any) => {
    //     setIsPosterDirty(true)
    //     setPosterFile(file)
    // }


    const [year, setYear] = useState<number | null>(isEdit ? currentExtraReward?.year : null)

    const [month, setMonth] = useState<number | null>(isEdit ? currentExtraReward?.month : null)

    const [token, setToken] = useState<number | null>(isEdit ? currentExtraReward?.token : null)

    const [daysForRewards, setDaysForRewards] = useState<number | null>(isEdit ? currentExtraReward?.daysForRewards : null)

    
   


    interface IRuntimeForm {
        [key: string]: any;
    }


    const [isSaving, setIsSaving] = useState(false)


    const onSubmit = () => {
        setIsSaving(true)
        if (isEdit) {
      
        let extraRewardData = {id: '' ,year: 0, month: 0, daysForRewards: 0, token: 0}
        if (currentExtraReward._id) {
            extraRewardData.id = currentExtraReward._id
        }

        if (year) {
            extraRewardData.year = year
        }

        if (month) {
            extraRewardData.month = month
        }

        if (daysForRewards) {
            extraRewardData.daysForRewards = daysForRewards
        }

        if (token) {
            extraRewardData.token = token
        }


            // updateOneAnnouncementById(announcementData, paginationParams, onSuccess, onError)(dispatch).then(() => setIsSaving(false))
        } else {

            let extraRewardData = {year: 0, month: 0, daysForRewards: 0, token: 0}
       
            if (year) {
                extraRewardData.year = year
            }
    
            if (month) {
                extraRewardData.month = month
            }
    
            if (daysForRewards) {
                extraRewardData.daysForRewards = daysForRewards
            }
    
            if (token) {
                extraRewardData.token = token
            }

            createExtraReward(extraRewardData,onSuccess, onError)(dispatch).then(() => setIsSaving(false))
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
                                        <TextField {...register('year')} required
                                            variant='outlined' margin='normal' fullWidth
                                            label='Year' name='Year' size='small'
                                            disabled={isSaving}
                                            value={year}
                                            error={Boolean(errors.year?.message)}
                                            helperText={errors.year?.message}
                                            //    onChange={prizeNameChangeHandler}
                                            onChange={(e: any) => {
                                                setValue('year', e.target.value)
                                                setYear(e.target.value)
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>


                            <Grid item xs={12} sm={12} md={6}>
                                <Grid container spacing={1}>
                                    <Grid item xs={12}>
                                        <TextField {...register('month')} required
                                            variant='outlined' margin='normal' fullWidth
                                            label='Month' name='Month' size='small'
                                            disabled={isSaving}
                                            value={month}
                                            error={Boolean(errors.month?.message)}
                                            helperText={errors.month?.message}
                                            //    onChange={prizeNameChangeHandler}
                                            onChange={(e: any) => {
                                                setValue('month', e.target.value)
                                                setMonth(e.target.value)
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>

                            <Grid item xs={12} sm={12} md={6}>
                                <Grid container spacing={1}>
                                    <Grid item xs={12}>
                                        <TextField {...register('extraRewardToken')} required
                                            variant='outlined' margin='normal' fullWidth
                                            label='Extra Reward Token' name='Extra Reward Token' size='small'
                                            disabled={isSaving}
                                            value={token}
                                            error={Boolean(errors.extraRewardToken?.message)}
                                            helperText={errors.extraRewardToken?.message}
                                            //    onChange={prizeNameChangeHandler}
                                            onChange={(e: any) => {
                                                setValue('extraRewardToken', e.target.value)
                                                setToken(e.target.value)
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>

                            <Grid item xs={12} sm={12} md={6}>
                                <Grid container spacing={1}>
                                    <Grid item xs={12}>
                                        <TextField {...register('daysForRewards')} required
                                            variant='outlined' margin='normal' fullWidth
                                            label='Days For Rewards' name='Days For Rewards' size='small'
                                            disabled={isSaving}
                                            value={daysForRewards}
                                            error={Boolean(errors.daysForRewards?.message)}
                                            helperText={errors.daysForRewards?.message}
                                            //    onChange={prizeNameChangeHandler}
                                            onChange={(e: any) => {
                                                setValue('daysForRewards', e.target.value)
                                                setDaysForRewards(e.target.value)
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

export default EditExtraReward