import {useState} from "react"

function SimplePomodoro() {
  const [settings, setSettings] = useState({
    mode: true,
    focus: 25,
    until: 4,
    short: 5,
    long: 15,
    resume: false,
    sound: true,
    notifications: true
  });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  return (
    <>
    </>
  )
}
export default SimplePomodoro;