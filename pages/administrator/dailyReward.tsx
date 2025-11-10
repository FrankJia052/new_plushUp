
import { NextPage } from 'next';

import MiniDrawer from "../../src/layout/Layout";


import * as React from "react";
import dayjs, { Dayjs } from "dayjs";
import Badge from "@mui/material/Badge";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { PickersDay, PickersDayProps } from "@mui/x-date-pickers/PickersDay";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { DayCalendarSkeleton } from "@mui/x-date-pickers/DayCalendarSkeleton";
import moment from 'moment/moment'
import { makeStyles } from '@mui/styles';
import { Box, Fade, Modal } from '@mui/material';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Button, CircularProgress, FormControl, FormHelperText, FormLabel, Grid, TextField } from "@mui/material"
import CasinoIcon from '@mui/icons-material/Casino';
import { sendErrorMessage, sendSuccessMessage } from '../../redux/actions/messageActions';
import { useDispatch, useSelector } from 'react-redux';
import { createDailyReward, fetchAllDailyReward } from '../../redux/actions/dailyRewardAction';
import DraggableDialog from 'components/DraggableDialog';
import LoadingScreen from 'components/LoadingScreen';
import useCallbackState from 'hooks/useCallbackState';
import EditDailyReward from 'components/EditDailyReward';


const useStyles = makeStyles({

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
  },

  root: {
    // width: "100%",
    // height: "100%",




    // "& .Mui-selected, & .Mui-selected:focus, & .Mui-selected:hover": {
    //   color: `white !important`,
    //   backgroundColor: `green!important`,
    //   height: "100%"

    // },


    // // // " .MuiDayCalendar-weekContainer css-flbe84-MuiDayCalendar-weekContainer": {
    // // //   marginTop: "30px"

    // // // },

    // "& > div > div": {
    //   justifyContent: "space-between !important",
    //   paddingLeft: '10px',
    //   paddingRight: '10px',
    //   paddingTop: '10px',
    //   paddingBottom: '10px',
    //   // height: "100%"
    // },
    // "& div[role=row]": {
    //   paddingLeft: '10px',
    //   paddingRight: '10px',
    //   paddingTop: '10px',
    //   paddingBottom: '10px',
    //   justifyContent: "space-between !important",
    //   // height: "100%"
    // },
  },

  viewTransitionContainer: {
    // "& > div > div": {
    //   justifyContent: "space-between !important",
    //   paddingLeft: '10px',
    //   paddingRight: '10px',
    //   paddingTop: '30px',
    //   paddingBottom: '40px',
    // },
    // "& div[role=row]": {
    //   paddingLeft: '10px',
    //   paddingRight: '10px',

    //   paddingTop: '30px',
    //   paddingBottom: '40px',
    //   justifyContent: "space-between !important",
    // },
  },


  calendarHeight: {
    // "& .MuiDateCalendar-root": {

    //   minHeight: "800px!important",
    //   height: "800px!important"

    // },
    // "& .css-1cafy48-MuiPickersSlideTransition-root-MuiDayCalendar-slideTransition": {
    //   overflow: "visible"
    // },
    // "& .MuiDayCalendar-weekContainer": {
    //   marginBottom: "60px"
    // },
    // "& .MuiDayCalendar-slideTransition css-2ldko6": {
    //   overflowX: "visible"
    // }

  }
})





function getRandomNumber(min: number, max: number) {
  return Math.round(Math.random() * (max - min) + min);
}

/**
 * Mimic fetch with abort controller https://developer.mozilla.org/en-US/docs/Web/API/AbortController/abort
 * ⚠️ No IE11 support
 */
function fakeFetch(date: Dayjs, { signal }: { signal: AbortSignal }) {
  return new Promise<{ daysToHighlight: number[] }>((resolve, reject) => {
    const timeout = setTimeout(() => {
      const daysInMonth = date.daysInMonth();

      const daysToHighlight = [1, 2, 3, 4, 5].map(() =>
        getRandomNumber(1, daysInMonth)
      );



      resolve({ daysToHighlight });
    }, 500);

    signal.onabort = () => {
      clearTimeout(timeout);
      reject(new DOMException("aborted", "AbortError"));
    };
  });
}



function ServerDay(
  props: PickersDayProps<Dayjs> & { highlightedDays?: number[] }
) {


  const {
    highlightedDays = [],
    day, outsideCurrentMonth, ...other } = props;

  const isSelected =
    !props.outsideCurrentMonth &&
    highlightedDays.indexOf(props.day.date()) >= 0;




  return (
    <Badge
      key={props.day.toString()}
      overlap="circular"
      badgeContent={isSelected ? "22" : undefined}
    >
      <PickersDay
        {...other}
        outsideCurrentMonth={outsideCurrentMonth}
        day={day}
      />
    </Badge>
  );
}

const schema = yup.object().shape({
  smallPrize: yup.number().required(),
  smallPrizePercentage: yup.number().required(),
  middlePrize: yup.number().required(),
  middlePrizePercentage: yup.number().required(),
  bigPrize: yup.number().required(),
  bigPrizePercentage: yup.number().required(),

})

type FormData = yup.InferType<typeof schema>;





const DailyReward: NextPage = () => {

  const [month, setMonth] = useState(moment().month() + 1)
  const [year, setYear] = useState(moment().year())
  const [openDailyRewardModal, setOpenDailyRewardModal] = useState(false)

  // const initialValue = dayjs(moment(`${year}-${month}`).format());
  const initialValue = dayjs(moment().format());


  const dispatch = useDispatch();
  const classes = useStyles()

  useEffect(() => {
    
    fetchAllDailyReward()(dispatch)


  }, [])
  const allDailyReward = useSelector((state: any) => state?.dailyRewardReducer?.allDailyReward)


  const isFS = useSelector((state: any) => state.userSetting?.draggableDialogFS)
  const fSHash = useSelector((state: any) => state.userSetting?.draggableDialogFSHash)

  let allDailyRewardForSpecificYearAndMonth = allDailyReward.filter((reward: any) => reward.year === year &&  reward.month === month)?.map((item: any) => item.token)




  const requestAbortController = React.useRef<AbortController | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [highlightedDays, setHighlightedDays] = React.useState(Array.from({ length: moment().daysInMonth() }, (_, i) => i + 1));

  const fetchHighlightedDays = (date: Dayjs) => {

    // const controller = new AbortController();
    // fakeFetch(date, {
    //   signal: controller.signal
    // })
    //   .then(({ daysToHighlight }) => {

    //     console.log(`daysToHighlight`, daysToHighlight)
    //  console.log(`year`, year)
    //  console.log(`month`, month)

    //     setHighlightedDays( Array.from({length: moment(`${year}-${month+1}`).daysInMonth()}, (_, i) => i + 1));
    //     setIsLoading(false);
    //   })
    //   .catch((error) => {
    //     console.log(`error`)
    //     // ignore the error if it's caused by `controller.abort`
    //     if (error.name !== "AbortError") {
    //       throw error;
    //     }
    //   });

    // requestAbortController.current = controller;
  };

  React.useEffect(() => {
    fetchHighlightedDays(initialValue);
    // abort request on unmount
    return () => requestAbortController.current?.abort();
  }, []);

  const [isLoaded, setIsLoaded] = useState(false)
  const closeModal = () => {
    // dispatch({ type: 'currentDailyReward', payload: [] })
    setOpenDailyRewardModal(false)
    setIsLoaded(false)
}



  // const [month, setMonth] = useState(moment().month()+1)
  // const [year, setYear] = useState(moment().year())


  // const handleMonthChange = (date: any) => {
  //   if (requestAbortController.current) {
  //     requestAbortController.current.abort();
  //   }
  //   setIsLoading(true);

  //   const controller = new AbortController();
  //   fakeFetch(date, {
  //     signal: controller.signal
  //   })
  //     .then(({ daysToHighlight }) => {

  //       setHighlightedDays(Array.from({ length: moment(`${year}-${month}`).daysInMonth() }, (_, i) => i + 1));
  //       setIsLoading(false);
  //     })
  //     .catch((error) => {
  //       console.log(`error`)
  //       // ignore the error if it's caused by `controller.abort`
  //       if (error.name !== "AbortError") {
  //         throw error;
  //       }
  //     });

  //   requestAbortController.current = controller;
  //   setMonth(dayjs(date).month() + 1)
  //   setYear(dayjs(date).year())
  //   // setHighlightedDays( Array.from({length: moment(`${year}-${month}`).daysInMonth()}, (_, i) => i + 1));
  // };



  const onSuccess = (msg: any) => {
    sendSuccessMessage(dispatch, msg)
  }

  const onError = (msg: any) => {
    sendErrorMessage(dispatch, msg)
  }

  const onSubmit = () => {
    if (year && month && smallPrize && middlePrize && bigPrize &&
      smallPrizePercentage && middlePrizePercentage && bigPrizePercentage) {
      createDailyReward({
        year, month, smallPrize, middlePrize, bigPrize,
        smallPrizePercentage, middlePrizePercentage, bigPrizePercentage
      }, onSuccess, onError)(dispatch)
    }
  }



  const { register, handleSubmit, formState: { errors }, setError, setValue } = useForm<FormData>({
    resolver: yupResolver(schema),
    reValidateMode: 'onChange'
  })


  const [smallPrize, setSmallPrize] = useState(5)
  const [middlePrize, setMiddlePrize] = useState(10)
  const [bigPrize, setBigPrize] = useState(15)
  const [smallPrizePercentage, setSmallPrizePercentage] = useState(70)
  const [middlePrizePercentage, setMiddlePrizePercentage] = useState(20)
  const [bigPrizePercentage, setBigPrizePercentage] = useState(10)


  const [day, setDay] = useCallbackState<number>(1)



  const handleDailyRewardEditAction = (params: any) => {
 
  
// dayjs(params).date()
// Array.from({ length: moment(`${year}-${month}`).daysInMonth() }, (_, i) => i + 1)

    setDay(
      dayjs(params).date()
      
      ,() => {
    
      setOpenDailyRewardModal(true)})

      setOpenDailyRewardModal(true)
   
  
}



  return (
    <>
      <MiniDrawer>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Box component="div" className={classes.calendarHeight}>
            <DateCalendar
            onChange={(e: any) => handleDailyRewardEditAction(e)}
            //  onChange={(e: any) => 
            //   console.log(`kkk`, e, dayjs(e).date())
            //   // setDay(moment(e).day())
            // }
              className={classes.root}
              defaultValue={initialValue}
              loading={isLoading}
              // onYearChange={handleMonthChange}
              onYearChange={(date: any) => {
                if (requestAbortController.current) {
                  requestAbortController.current.abort();
                }
                setIsLoading(true);

                const controller = new AbortController();
                fakeFetch(date, {
                  signal: controller.signal
                })
                  .then(({ daysToHighlight }) => {




                    setMonth(dayjs(date).month() + 1)
                    setYear(dayjs(date).year())

                    setHighlightedDays(Array.from({ length: moment(`${dayjs(date).year()}-${dayjs(date).month() + 1}`).daysInMonth() }, (_, i) => i + 1));
                    setIsLoading(false);
                  })
                  .catch((error) => {
                    console.log(`error`)
                    // ignore the error if it's caused by `controller.abort`
                    if (error.name !== "AbortError") {
                      throw error;
                    }
                  });

                requestAbortController.current = controller;


              }}






              // onMonthChange={handleMonthChange}
              onMonthChange={(date: any) => {

            
                if (requestAbortController.current) {
                  requestAbortController.current.abort();
                }
                setIsLoading(true);

                const controller = new AbortController();
                fakeFetch(date, {
                  signal: controller.signal
                })
                  .then(({ daysToHighlight }) => {

                    setHighlightedDays(Array.from({ length: moment(`${dayjs(date).year()}-${dayjs(date).month() + 1}`).daysInMonth() }, (_, i) => i + 1));
                    setIsLoading(false);
                  })
                  .catch((error) => {
                    console.log(`error`)
                    // ignore the error if it's caused by `controller.abort`
                    if (error.name !== "AbortError") {
                      throw error;
                    }
                  });

                requestAbortController.current = controller;
                setMonth(dayjs(date).month() + 1)
                setYear(dayjs(date).year())
              }}
              renderLoading={() => <DayCalendarSkeleton />}
              // shouldDisableDate={disablePastDays}
              // disableFuture
              // disablePast
              slots={{
                // day: ServerDay

                day: (props: PickersDayProps<Dayjs> & { highlightedDays?: number[] }) => {
                  const {
                    highlightedDays = [],
                    day, outsideCurrentMonth, ...other } = props;


                  const isSelected =
                    !props.outsideCurrentMonth &&
                    highlightedDays.indexOf(props.day.date()) >= 0;
                  return (
               


                    <Badge
                      key={props.day.toString()}
                      overlap="circular"
                      badgeContent={isSelected ? allDailyRewardForSpecificYearAndMonth[props.day.date()-1] : undefined}
                      max={99999999}
                    >
                      <PickersDay
                        {...other}
                        outsideCurrentMonth={outsideCurrentMonth}
                        day={day}
                      // {...props}
                      />
                    </Badge>

                  );
                },


              }}
              slotProps={{
                day: {
                  highlightedDays
                } as any
              }}
            />


            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container justifyContent='center' spacing={2}>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <FormLabel component='legend'>Reward Level and Percentage </FormLabel>
                  </FormControl>
                </Grid>

                <Grid item xs={12}>
                  <Grid container spacing={2} direction={'row'}>
                    <Grid item xs={12} sm={12} md={6}>
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <TextField {...register('smallPrize')} required
                            variant='outlined' margin='normal' fullWidth
                            label='Small Prize' name='Small Prize' size='small'
                            // disabled={isSaving}
                            value={smallPrize}
                            error={Boolean(errors.smallPrize?.message)}
                            helperText={errors.smallPrize?.message}
                            //    onChange={prizeNameChangeHandler}
                            onChange={(e: any) => {
                              setValue('smallPrize', e.target.value)
                              setSmallPrize(e.target.value)
                            }}
                          />
                        </Grid>
                      </Grid>
                    </Grid>

                    <Grid item xs={12} sm={12} md={6}>
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <TextField {...register('smallPrizePercentage')} required
                            variant='outlined' margin='normal' fullWidth
                            label='Small Prize Percentage' name='Small Prize Percentage' size='small'
                            // disabled={isSaving}
                            value={smallPrizePercentage}
                            error={Boolean(errors.smallPrizePercentage?.message)}
                            helperText={errors.smallPrizePercentage?.message}
                            //    onChange={prizeNameChangeHandler}
                            onChange={(e: any) => {
                              setValue('smallPrizePercentage', e.target.value)
                              setSmallPrizePercentage(e.target.value)
                            }}
                          />
                        </Grid>
                      </Grid>
                    </Grid>

                    <Grid item xs={12} sm={12} md={6}>
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <TextField {...register('middlePrize')} required
                            variant='outlined' margin='normal' fullWidth
                            label='Middle Prize' name='Middle Prize' size='small'
                            // disabled={isSaving}
                            value={middlePrize}
                            error={Boolean(errors.middlePrize?.message)}
                            helperText={errors.middlePrize?.message}
                            //    onChange={prizeNameChangeHandler}
                            onChange={(e: any) => {
                              setValue('middlePrize', e.target.value)
                              setMiddlePrize(e.target.value)
                            }}
                          />
                        </Grid>
                      </Grid>
                    </Grid>

                    <Grid item xs={12} sm={12} md={6}>
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <TextField {...register('middlePrizePercentage')} required
                            variant='outlined' margin='normal' fullWidth
                            label='Middle Prize Percentage' name='Middle Prize Percentage' size='small'
                            // disabled={isSaving}
                            value={middlePrizePercentage}
                            error={Boolean(errors.middlePrizePercentage?.message)}
                            helperText={errors.middlePrizePercentage?.message}

                            onChange={(e: any) => {
                              setValue('middlePrizePercentage', e.target.value)
                              setMiddlePrizePercentage(e.target.value)
                            }}
                          />
                        </Grid>
                      </Grid>
                    </Grid>

                    <Grid item xs={12} sm={12} md={6}>
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <TextField {...register('bigPrize')} required
                            variant='outlined' margin='normal' fullWidth
                            label='Big Prize' name='Big Prize' size='small'
                            // disabled={isSaving}
                            value={bigPrize}
                            error={Boolean(errors.bigPrize?.message)}
                            helperText={errors.bigPrize?.message}
                            //    onChange={prizeNameChangeHandler}
                            onChange={(e: any) => {
                              setValue('bigPrize', e.target.value)
                              setBigPrize(e.target.value)

                            }}
                          />
                        </Grid>
                      </Grid>
                    </Grid>

                    <Grid item xs={12} sm={12} md={6}>
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <TextField {...register('bigPrizePercentage')} required
                            variant='outlined' margin='normal' fullWidth
                            label='Big Prize Percentage' name='Big Prize Percentage' size='small'
                            // disabled={isSaving}
                            value={bigPrizePercentage}
                            error={Boolean(errors.bigPrizePercentage?.message)}
                            helperText={errors.bigPrizePercentage?.message}
                            //    onChange={prizeNameChangeHandler}
                            onChange={(e: any) => {

                              setValue('bigPrizePercentage', e.target.value)
                              setBigPrizePercentage(e.target.value)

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
                            <CasinoIcon />
                            {/* {!isSaving ? (isEdit ? 'SUBMIT' : 'CREATE') : `SAVING...`} */}
                          </Button>
                          {/* {isSaving && <CircularProgress size={24} className={classes.buttonProgress} />} */}
                        </div>
                      </Grid>
                    </Grid>

                  </Grid>
                </Grid>
              </Grid>


            </form>




          </Box>

        </LocalizationProvider>


        <Modal
                    aria-labelledby="transition-modal-title"
                    aria-describedby="transition-modal-description"
                    open={openDailyRewardModal}
                    onClose={() => closeModal()}
                    closeAfterTransition

                >
                    <Fade in={openDailyRewardModal}>
                        <Box component="div" sx={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '70vw',
                            height: '80vh',
                            minWidth: '390px',
                            p: 4,
                        }}>
                            <DraggableDialog
                                open={Boolean(openDailyRewardModal)}
                                onClose={() => closeModal()}
                                title={`Edit Daily Reward`}
                                isLoaded={Boolean(openDailyRewardModal)}
                                isFS={isFS}
                                fSHash={fSHash}
                            >

                                {
                                    openDailyRewardModal
                                        ?
                                       <EditDailyReward year={year} month={month} day={day} dailyRewardNumber={allDailyRewardForSpecificYearAndMonth[day-1]} />
                                    
                                        : <LoadingScreen message='Loading...' />
                                }
                            </DraggableDialog>
                        </Box>
                    </Fade>
                </Modal>

      </MiniDrawer>
    </>
  )
}

export default DailyReward