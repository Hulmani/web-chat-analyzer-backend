console.log("Converting timestamp to ISO format...");
function convertToISO(timestampStr) {
  // Example: '9:03 PM, 7/3/2025'
  const [timePart, datePart] = timestampStr.split(",");
  const [time, meridiem] = timePart.trim().split(" ");
  const [month, day, year] = datePart.trim().split("/").map(Number);

  let [hours, minutes] = time.split(":").map(Number);

  if (meridiem === "PM" && hours !== 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;

  // Build a Date object
  const dateObj = new Date(year, month - 1, day, hours, minutes);
  return dateObj.toISOString();
}


console.log("Converted timestamp:", convertToISO("6:44 PM, 7/11/2025")); // Example usage