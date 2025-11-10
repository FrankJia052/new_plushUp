import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import { useSelector, useDispatch } from 'react-redux';
import React, { useCallback, useState } from 'react';
import { Box, Button, InputAdornment, SvgIcon, TextField} from '@mui/material';
import { debounce } from '@mui/material/utils'
import Loading from 'icons/lineal/Loading';

type Props = {
    listName: string
    filterTarget: string
    resetMethod: () => void
}

// listName has to be the name same as in redux store (allPlayers, allBundles etc.)
// filterTarget: key in object for filtering

const SearchBar = ({ handleChange, placeholder, size, type, variant }: {handleChange: any, placeholder: string, size: any, type: string, variant: any}) => {

    return (
        <TextField
        sx={{"Input::-webkit-search-cancel-button": {cursor: 'pointer'}}}


        // fullWidth
        variant={variant}
        placeholder={placeholder}
        size={size}
        type={type}
        onChange={event => handleChange(event.currentTarget.value)}
        onMouseEnter={(event: any) => {
            if(event.target.type === type){event.target.select()}
        }}
        InputProps={{
            startAdornment: <InputAdornment position='start'>
                <SvgIcon fontSize='small' color='action'>
                    {/* <SearchIcon size={20}/> */}
                </SvgIcon>
            </InputAdornment>,
        
        }}
    />
    )
}

export default SearchBar