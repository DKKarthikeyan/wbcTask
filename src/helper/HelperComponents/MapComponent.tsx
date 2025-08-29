export const MapComponent = ({mapAddress}:{
  mapAddress:string
}) => {

  return (
  <iframe
  title="Google Maps"
  src={`https://maps.google.com/maps?q=${encodeURIComponent(mapAddress)}&output=embed`}
  width="100%"
  height="300"
  className="mt-4 border"
/>

  );
};
