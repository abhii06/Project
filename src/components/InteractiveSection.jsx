import { Stack, Typography } from "@mui/material";
import { useConversationManager } from "../context/ConversationContext";
import { themes } from "../theme/theme";

export default function InteractiveSection() {
  const { flowId, aiResponse } = useConversationManager();

  // let flowId = 31; // Example value, replace with actual logic
  const componentToRender =
    flowId === 20 ? <Typography>Add your component here</Typography> : "";

  return (
    <Stack
      bgcolor={themes.default.palette.background.paper}
      borderRadius={5}
      flexGrow={1}
      width={"100%"}
      minHeight={"40dvh"}
      height={"fit-content"}
      justifyContent={"space-between"}
    >
      {componentToRender}
    </Stack>
  );
}
