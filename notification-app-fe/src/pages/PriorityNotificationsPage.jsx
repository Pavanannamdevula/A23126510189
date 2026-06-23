import { useState } from "react";
import {
  Box,
  Typography,
  Stack,
  Select,
  MenuItem
} from "@mui/material";

import { useNotifications } from "../hooks/useNotifications";
import { NotificationCard } from "../components/NotificationCard";


export function PriorityNotificationsPage(){

  const [limit,setLimit] = useState(10);

  const {
    notifications,
    loading
  } = useNotifications("All",1);


  const priorityOrder = {
    Placement:1,
    Result:2,
    Event:3
  };


  const sortedNotifications =
    [...notifications].sort((a,b)=>{


      const typeCompare =
      priorityOrder[a.Type] -
      priorityOrder[b.Type];


      if(typeCompare !== 0){
        return typeCompare;
      }


      return (
        new Date(b.Timestamp)
        -
        new Date(a.Timestamp)
      );

    });


  const topNotifications =
    sortedNotifications.slice(0,limit);



return (

<Box sx={{maxWidth:900,mx:"auto",p:3}}>


<Typography variant="h4" mb={3}>
Priority Notifications
</Typography>


<Select
value={limit}
onChange={(e)=>setLimit(e.target.value)}
>

<MenuItem value={10}>
Top 10
</MenuItem>

<MenuItem value={15}>
Top 15
</MenuItem>

<MenuItem value={20}>
Top 20
</MenuItem>


</Select>


<Stack spacing={2} mt={3}>


{
loading ? (

<Typography>
Loading...
</Typography>

)

:

topNotifications.map((item)=>(

<NotificationCard
key={item.ID}
notification={item}
/>

))


}


</Stack>


</Box>

)

}