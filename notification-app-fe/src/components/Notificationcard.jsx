import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Box
} from "@mui/material";

export function NotificationCard({ notification }) {


const getColor = (type)=>{

switch(type){

case "Placement":
return "success";

case "Result":
return "primary";

case "Event":
return "warning";

default:
return "default";

}

};


return (

<Card

sx={{

borderRadius:3,

boxShadow:
"0 8px 30px rgba(0,0,0,0.08)",

transition:"0.3s",

"&:hover":{

transform:"translateY(-5px)",

boxShadow:
"0 15px 35px rgba(0,0,0,0.15)"

}

}}

>


<CardContent>


<Stack

direction="row"

justifyContent="space-between"

alignItems="center"

>


<Box>

<Typography

variant="h6"

fontWeight="700"

>

{notification.Message}

</Typography>


<Typography

variant="body2"

color="text.secondary"

mt={1}

>

{notification.Timestamp}

</Typography>


</Box>


<Chip

label={notification.Type}

color={getColor(notification.Type)}

sx={{

fontWeight:"bold",

px:1

}}

/>


</Stack>


</CardContent>


</Card>


)


}