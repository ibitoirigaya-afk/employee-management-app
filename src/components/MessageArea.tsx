type Props = {
  message: string
  errorMessage: string
}

export default function MessageArea({ message, errorMessage }: Props) {
  return (
    <>
      {message !== '' && (
        <p className="success-message">
          {message}
        </p>
      )}

      {errorMessage !== '' && (
        <p className="error-message">
          {errorMessage}
        </p>
      )}
    </>
  )
}