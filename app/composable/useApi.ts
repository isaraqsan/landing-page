export const useApi = (endpoint: string, opts: any = {}) => {
    const config = useRuntimeConfig()
    const url = `${config.public.API_URL}${endpoint}`

    return useFetch(url, {
        server: false,
        ...opts
    })
}
