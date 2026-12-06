import {useState, useEffect} from "react";
import useSettings from "./useSettings"
const {settings, updateSettings} = useSettings();
const defaultValues = {
  isPaused: false;
  timeLeft: 
}