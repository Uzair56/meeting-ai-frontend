export const useApi = () => {
  const config = useRuntimeConfig()
  const authStore = useAuthStore()

  const apiFetch = async (endpoint: string, options: any = {}) => {
    const headers: Record<string, string> = { ...(options.headers || {}) }

    if (authStore.token) {
      headers['Authorization'] = `Bearer ${authStore.token}`
    }

    return await $fetch(`${config.public.apiBase}${endpoint}`, {
      ...options,
      headers
    })
  }

  return { apiFetch }
}