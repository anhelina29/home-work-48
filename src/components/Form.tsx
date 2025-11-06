import {TextField} from "@mui/material";
import RadioButton from "./RadioButton";
import SelectField from "./SelectField"
import {Button} from "@mui/material";
import '../styles.css'

export const Form = () => {
    return (
        <div className="form-container">
            <h1 className="title">Registration form</h1>
            <TextField sx={{minWidth: 200}} id="outlined-basic" label="Full name" variant="outlined" required/>
            <SelectField />
            <RadioButton />
            <TextField
                id="outlined-multiline-static"
                label="Hobbies"
                multiline
                rows={4}
                defaultValue="Programming, sport and others...."
            />
            <Button variant="contained" sx={{minWidth: 200, backgroundColor: '#5d71dd'}}>Submit</Button>
        </div>
    )
}