export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null as string | null,
    user: null as { id: number; email: string } | null
  }),

  actions: {
    async login(email: string, password: string) {
      const { apiFetch } = useApi()

      const formData = new URLSearchParams()
      formData.append('username', email)
      formData.append('password', password)

      const response: any = await apiFetch('/auth/login', {
        method: 'POST',
        body: formData,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      })

      this.token = response.access_token
      if (process.client) {
        localStorage.setItem('access_token', response.access_token)
      }
    },

    async register(email: string, password: string) {
      const { apiFetch } = useApi()
      return await apiFetch('/auth/register', {
        method: 'POST',
        body: { email, password }
      })
    },

    logout() {
      this.token = null
      this.user = null
      if (process.client) {
        localStorage.removeItem('access_token')
      }
    },

    initFromStorage() {
      if (process.client) {
        const stored = localStorage.getItem('access_token')
        if (stored) {
          this.token = stored
        }
      }
    }
  }
})