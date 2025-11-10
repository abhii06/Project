import {
  Business,
  ChevronLeft,
  ExpandLess,
  ExpandMore,
  Menu,
  SubdirectoryArrowRight,
} from "@mui/icons-material";
import {
  Collapse,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
  styled,
  useTheme,
} from "@mui/material";
import MuiDrawer from "@mui/material/Drawer";
import React, { useState } from "react";
import { useConversationManager } from "../../context/ConversationContext";
const layoutStructure = [];

const drawerWidth = 240;

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-start",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  minWidth: drawerWidth,
  width: "fit-content",
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  overflowX: "hidden",
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  "& .MuiDrawer-paper": {
    width: "fit-content",
    overflowX: "hidden",
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
}));

export default function CustomDrawer({
  open = true,
  handleDrawerClose = () => {},
}) {
  const theme = useTheme();
  const { setIsSmallUI, setSetup, setVideoDir, setVideoId } =
    useConversationManager();
  const [expandedItems, setExpandedItems] = useState({});
  const [selectedItem, setSelectedItem] = useState(null);

  const handleClickList = (newSetup, itemKey) => {
    setIsSmallUI(true);
    setSetup(newSetup);
    setVideoDir(newSetup?.videoDir);
    setVideoId(newSetup?.videoId);
    setSelectedItem(itemKey);
  };

  const toggleExpand = (index) => {
    setExpandedItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const renderListItems = (items, level = 0) => {
    return items.map((item, index) => {
      const hasSublist = item?.component && item.component.length > 0;
      const itemKey = item?.id;
      const isSelected = selectedItem === itemKey;

      return (
        <React.Fragment key={itemKey}>
          <ListItem disablePadding sx={{ display: "block", pl: level * 2 }}>
            <Stack
              sx={{
                borderRadius: 2,
                // background: isSelected
                //   ? "linear-gradient(45deg, #319df9, #00bb96)"
                //   : "transparent",
                cursor: "pointer",
              }}
            >
              <ListItemButton onClick={() => handleClickList(item, itemKey)}>
                <ListItemIcon
                  sx={{ minWidth: 0, justifyContent: "center", color: "white" }}
                >
                  {level > 0 ? (
                    <SubdirectoryArrowRight
                      sx={{ color: "#ffffff", width: 16, height: 16 }}
                    />
                  ) : (
                    <Business
                      sx={{ color: "#ffffff", width: 20, height: 20 }}
                    />
                  )}
                </ListItemIcon>
                <ListItemText
                  secondary={item.title}
                  sx={{
                    color: "white",
                    pl: 2,
                    "& .MuiListItemText-secondary": {
                      color: "white",
                    },
                  }}
                />
                <Stack
                  ml={4}
                  onClick={(e) => {
                    e.stopPropagation();
                    hasSublist && toggleExpand(itemKey);
                  }}
                >
                  {hasSublist &&
                    (expandedItems[itemKey] ? (
                      <ExpandLess sx={{ color: "#ffffff" }} />
                    ) : (
                      <ExpandMore sx={{ color: "#ffffff" }} />
                    ))}
                </Stack>
              </ListItemButton>
            </Stack>
          </ListItem>
          {hasSublist && (
            <Collapse in={expandedItems[itemKey]} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                {renderListItems(item.component, level + 1)}
              </List>
            </Collapse>
          )}
        </React.Fragment>
      );
    });
  };

  return (
    <Drawer
      variant="permanent"
      open={open}
      sx={{
        "& .MuiDrawer-paper": {
          bgcolor: "#00000090",
          height: "fit-content",
          backdropFilter: "blur(10px)",
          top: 16,
          left: 16,
          borderRadius: 2,
        },
      }}
    >
      <DrawerHeader>
        <IconButton onClick={handleDrawerClose}>
          {!open ? (
            <Menu sx={{ color: "#ffffff" }} />
          ) : (
            <ChevronLeft sx={{ color: "#ffffff" }} />
          )}
        </IconButton>
        {open && (
          <Typography color="white" paddingLeft={2}>
            All Setups
          </Typography>
        )}
      </DrawerHeader>
      <Stack
        // display={open ? "flex" : "none"}
        sx={{
          width: open ? "fit-content" : 0,
          height: open ? "fit-content" : 0,
          overflow: "hidden",
          transition: "all 1s ease-in-out",
        }}
      >
        <Divider />
        <List sx={{ px: 2, maxHeight: "56vh", overflowY: "scroll" }}>
          {renderListItems(layoutStructure)}
        </List>
      </Stack>
    </Drawer>
  );
}
