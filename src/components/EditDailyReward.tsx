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
import { updateDailyReward } from "../../redux/actions/dailyRewardAction";



const schema = yup.object().shape({
    // extraRewardId: yup.string().required(),
    // year: yup.number().required(),
    // month: yup.number().required(),
    // day: yup.number().required(),
    newDailyRewardNumber: yup.number().required(),

})

type FormData = yup.InferType<typeof schema>;

const useDailyRewardtEditorStyles = makeStyles((theme) => ({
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



const EditDailyReward: React.FC<{year: any, month: number, day: number, dailyRewardNumber: any }> = ({
    year, month, day, dailyRewardNumber}) => {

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

    const classes = useDailyRewardtEditorStyles()

  

    const [newDailyRewardNumber, setNewDailyRewardNumber] = useState<number | null>(null)

    
   


    interface IRuntimeForm {
        [key: string]: any;
    }


    const [isSaving, setIsSaving] = useState(false)

 

    const onSubmit = () => {
        setIsSaving(true)
       
        let newDailyRewardData = {year: year, month: month, day: day, token: dailyRewardNumber}
   

        if (newDailyRewardNumber) {
            newDailyRewardData.token = Number(newDailyRewardNumber)
        }

        updateDailyReward(newDailyRewardData, onSuccess, onError)(dispatch).then(() => setIsSaving(false))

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
                                        <TextField 
                                            variant='outlined' margin='normal' fullWidth
                                            label='Year' name='Year' size='small'
                                            disabled={true}
                                            value={year}
                                           
                                            // error={Boolean(errors.year?.message)}
                                            // helperText={errors.year?.message}
                                     
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>


                            <Grid item xs={12} sm={12} md={6}>
                                <Grid container spacing={1}>
                                    <Grid item xs={12}>
                                        <TextField
                                            variant='outlined' margin='normal' fullWidth
                                            label='Month' name='Month' size='small'
                                            disabled={true}
                                            value={month}
                                            InputProps={{
                                                readOnly: true,
                                              }}
                                            // error={Boolean(errors.month?.message)}
                                            // helperText={errors.month?.message}
                                       
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>


                            <Grid item xs={12} sm={12} md={6}>
                                <Grid container spacing={1}>
                                    <Grid item xs={12}>
                                        <TextField
                                            variant='outlined' margin='normal' fullWidth
                                            label='Day' name='Day' size='small'
                                            disabled={true}
                                            value={day}
                                            InputProps={{
                                                readOnly: true,
                                              }}
                                            // error={Boolean(errors.day?.message)}
                                            // helperText={errors.day?.message}
                                       
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>


                       

                            <Grid item xs={12} sm={12} md={6}>
                                <Grid container spacing={1}>
                                    <Grid item xs={12}>
                                        <TextField 
                                            variant='outlined' margin='normal' fullWidth
                                            label='Daily Reward Number' name='Daily Reward Number' size='small'
                                            disabled={true}
                                            value={dailyRewardNumber}
                                            // error={Boolean(errors.newDailyRewardNumber?.message)}
                                            // helperText={errors.newDailyRewardNumber?.message}
                                            //    onChange={prizeNameChangeHandler}
                                            // onChange={(e: any) => {
                                            //     setValue('newDailyRewardNumber', e.target.value)
                                            //     setNewDailyRewardNumber(e.target.value)
                                            // }}
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>


                            <Grid item xs={12} sm={12} md={6}>
                                <Grid container spacing={1}>
                                    <Grid item xs={12}>
                                        <TextField {...register('newDailyRewardNumber')} required
                                            variant='outlined' margin='normal' fullWidth
                                            label='New Daily Reward Number' name='New Daily Reward Number' size='small'
                                            disabled={isSaving}
                                            value={newDailyRewardNumber}
                                            error={Boolean(errors.newDailyRewardNumber?.message)}
                                            helperText={errors.newDailyRewardNumber?.message}
                                            //    onChange={prizeNameChangeHandler}
                                            onChange={(e: any) => {
                                                setValue('newDailyRewardNumber', e.target.value)
                                                setNewDailyRewardNumber(e.target.value)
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
                                            {!isSaving ? 'SUBMIT'  : `SAVING...`}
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

export default EditDailyReward