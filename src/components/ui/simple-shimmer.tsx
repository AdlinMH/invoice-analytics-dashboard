interface InvoiceCardProps {
  isLoading?: boolean
}

export default function SimpleShimmer({ isLoading }: InvoiceCardProps) {
  return (
    isLoading ? (
      <>
        <div className="absolute top-0 right-0 left-0 bottom-0 bg-gray-200 z-20 animate-fade animate-infinite animate-duration-700 animate-ease-linear animate-alternate-reverse animate-fill-backwards"></div>
        <div className="absolute top-0 right-0 left-0 bottom-0 bg-white rounded-xl" />
      </>
      ) : null
  )
}