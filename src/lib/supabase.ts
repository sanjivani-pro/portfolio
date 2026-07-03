function createMockChain(methods: Record<string, any> = {}) {
  return new Proxy(
    {},
    {
      get(_, prop) {
        if (prop in methods) return methods[prop as string]
        return (...args: any[]) => createMockChain(methods)
      },
    }
  )
}

const mockQuery = {
  select: () => mockQuery,
  insert: () => mockQuery,
  update: () => mockQuery,
  delete: () => mockQuery,
  eq: () => mockQuery,
  order: () => mockQuery,
  single: () => mockQuery,
  limit: () => mockQuery,
  then: (resolve: Function) => resolve({ data: [], error: null }),
  catch: () => mockQuery,
  finally: () => mockQuery,
}

const mockSupabase = {
  from: () => mockQuery,
  channel: () => ({
    on: () => ({
      subscribe: () => ({}),
    }),
  }),
  removeChannel: () => {},
  storage: {
    from: () => ({
      upload: async () => ({ error: null }),
      getPublicUrl: () => ({ data: { publicUrl: '' } }),
    }),
  },
  auth: {
    getSession: async () => ({ data: { session: null }, error: null }),
    signInWithPassword: async () => ({ data: {}, error: null }),
    signOut: async () => ({ error: null }),
  },
}

export const supabase = mockSupabase as any
