import useSWR from 'swr'

const fetcher = (url) => fetch(url).then(r => r.json())

export function useApi(path){
  const url = `${process.env.NEXT_PUBLIC_API_URL}${path}`
  const { data, error, mutate } = useSWR(url, fetcher)
  return { data, error, mutate }
}
