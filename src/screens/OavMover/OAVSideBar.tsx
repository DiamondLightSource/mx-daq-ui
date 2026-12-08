import { Divider } from "@mui/material";
import { CoordinateSystem } from "./OAVCoordinateSystem";
import { PresetPositionsSideDrawer } from "./OAVPresetDrawer";
import { MoveArrows } from "./OAVMoveController";
import {
  BacklightControl,
  ChipTypeControl,
  ZoomControl,
} from "./OAVDeviceSettings";

export function OAVSideBar() {
  return (
    <>
      <Divider sx={{ my: 1 }}>OAV Movement Controller</Divider>
      <MoveArrows />
      <Divider sx={{ my: 1 }}>OAV Controls</Divider>
      <BacklightControl
        label="backlight-pos"
        pv="ca://BL24I-MO-BL-01:MP:SELECT"
      />
      <ZoomControl
        label="zoom-level"
        pv="ca://BL24I-EA-OAV-01:FZOOM:MP:SELECT"
      />
      <ChipTypeControl label="chip-type" pv="ca://BL24I-MO-IOC-13:GP1" />
      <CoordinateSystem />
      <Divider sx={{ my: 1 }}>Preset Positions</Divider>
      <PresetPositionsSideDrawer />
    </>
  );
}
