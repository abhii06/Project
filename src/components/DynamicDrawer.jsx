import { Avatar, Divider, Drawer, IconButton, Stack } from "@mui/material";
import ControlPanel from "./ControlPanel";
import React, { useState } from "react";

import { themes } from "../theme/theme";
import { ArrowBack } from "@mui/icons-material";
import { formatToReadable } from "../utils/convertText";
import InteractiveSection from "./InteractiveSection";
import { useConversationManager } from "../context/ConversationContext";
import TextTypingEffect from "./UI/TextTypingEffect";



import PassengerDetails from "./PassengerDetails";

// import GlobalKeyboard from "./kiosk/GlobalKeyboard";




export default function DynamicDrawer() {
  const { isSmallUI, flowId, aiMessage } = useConversationManager();


  return (
    <Stack height={"100%"} width={"100%"} justifyContent={"flex-end"}>
      <Drawer
        hideBackdrop
        anchor="bottom"
        open={true}
        // open={isSmallUI && flowId !== 10}
        sx={{
          p: 2,
          mt: "auto",
          // maxHeight: "65%",
          height: "fit-content",
          "& .MuiDrawer-paper": {
            overflow: "hidden",
            borderRadius: 6,
            position: "static",
            bgcolor: themes.default.palette.background.white,
          },
        }}
        onClose={() => { }}
      >
        <Stack spacing={1} p={1} pb={1} height="100%">
          {/* divider */}
          <Divider
            sx={{
              width: 100,
              mx: "auto !important",
              borderBottomWidth: 6,
              borderRadius: 9999,
            }}
          />
          {/* drawer header */}
          <Stack
            width={"100%"}
            borderRadius={5}
            direction={"row"}
            spacing={2}
            alignItems={"start"}
            justifyContent={"center"}
          >
            {/* <IconButton>
              <ArrowBack />
            </IconButton> */}
            <Stack
              alignItems="center"
              flexGrow={1}
              height={"4rem"}
              maxWidth={"90%"}
            >
              <TextTypingEffect
                text={
                  formatToReadable(aiMessage) ||
                  "Hello! Welcome to Adani One"
                }
                speed={250}
                delay={300}
                variant="body1"
                color="text.primary"
              />
            </Stack>
            {/* <Avatar /> */}


          </Stack>

        
          <PassengerDetails
            
          />
          <Stack width="100%" mt={2} spacing={2}  > 
         
           <ControlPanel/> 
           
          </Stack>

        </Stack>
      
      </Drawer>

    </Stack>
  );
}

