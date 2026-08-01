const STORAGE_KEY = 'auction-mock-db'


export function saveMockState(
  state: unknown,
) {

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(state),
  )

}


export function loadMockState<T>() {

  const data =
    localStorage.getItem(
      STORAGE_KEY,
    )


  if (!data) {
    return null
  }


  return JSON.parse(data) as T

}