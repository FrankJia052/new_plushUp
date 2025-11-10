import React, {useState} from 'react';
import {Box, Typography} from '@mui/material';
import clsx from 'clsx';
import {makeStyles} from '@mui/styles';
import {useDispatch} from 'react-redux';
// import {file2b64} from '../../../utils/Scripts';
// import {sendErrorMessage} from '../../../actions';

const file2b64 = (file: any, cb: any) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = ((e: any) => cb(e.target.result))
  }

  
const useStyles = makeStyles((theme) => ({
    formPreviewImage: {
        width: '100%',
        height: '500px',
        borderRadius: '20px',
        background: 'lightBlue',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        position: 'relative',
        '& label': {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            '& .badgeText': {
                padding: '8px',
                color: 'lightBlue',
                textAlign: 'center',
            },
            '& .badgeDrop': {
                opacity: 0
            }
        },
        '&.hasImage': {
            '& label': {
                alignItems: 'flex-end',
                '& .badgeText': {
                    width: '100%',
                    backgroundColor: 'rgba(0, 0, 0, 0.45)',
                    color: 'white',
                    borderRadius: '0 0 20px 20px'
                }
            }
        },
        '&.disabled': {
            opacity: 0.5,
        }
    },
}))


interface Props {
    initialImage: any
    onImageDrop: any
}

const imageTypes = ['image/jpeg', 'image/png']
const ImageUploaderContainer: React.FC<Props> = ({ initialImage, onImageDrop }) => {

    const dispatch = useDispatch()
    const classes = useStyles()
    const [posterImage, setPosterImage] = useState(initialImage)

   

    const handleImageDrop = (file: any) => {

        if (file) {
            if (imageTypes.includes(file.type)) {
                file2b64(file, (b64Image: any) => setPosterImage(b64Image))

       
                // onImageDrop(posterImage)
                onImageDrop(file)
            } else {
                // sendErrorMessage(dispatch, 'Invalid image type')
            }
        }
    }

    return (
        <Box component="div">
            <Box component="div"
                onDrop={e => {
                        handleImageDrop(e.dataTransfer.files[0])
           
                }}
                onDragOver={e => e.preventDefault()}
                style={{ backgroundImage: `url(${posterImage})` }}
                className={clsx(classes.formPreviewImage, {
                    'hasImage': posterImage,
                    // 'disabled': disabled
                })}
            >
                <label htmlFor='posterUpload'>
                    <Typography variant='body2' className='badgeText'>
                        Click to browse or drag and drop image
                    </Typography>
                    <input type='file'  id='posterUpload'
                           accept='image/png,image/jpeg'
                        //    disabled={disabled}
                           name="posterUpload"
                           onChange={(e: any) => 
                            {
                               handleImageDrop(e.target.files[0])
                            }
                       
                        }
                    />
                </label>
            </Box>

        </Box>
    )
}

export default ImageUploaderContainer
