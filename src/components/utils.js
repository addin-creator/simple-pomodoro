export function convertToStr(obj) {
  const res = JSON.stringify(obj);
  localStorage.setItem("storage", res);
}
export function convertToObj() {
  const str = localStorage.getItem("storage");
  const res = JSON.parse(str);
  return res 
}