export const HousePill = ({ house }: { house: string }) => (
  <span
    className={`py-1 px-3 rounded-md text-xs italic font-light bg-${house.toLowerCase()} text-white`}
  >
    {house}
  </span>
)
