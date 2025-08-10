import { useEffect, useRef, useState } from "react"
import { UserId, UserState } from "../ontology"
import { actions } from "astro:actions"
import { do_ } from "../utility"

export default function UserController() {
  const [userId, set_userId] = useState<UserId | undefined>()
  const [userState, set_userState] = useState<UserState | undefined>()

  const userId_ref = useRef<HTMLInputElement>(null)
  const name_ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
  }, [])

  async function update_userState() {
    if (!userId) return;
    const { data: userState, error } = await actions.User_get({ userId })
    if (error) throw error
    set_userState(userState)
  }

  useEffect(() => void do_(async () => {
    await update_userState()
  }), [userId])

  return (
    <div>
      <input ref={userId_ref} />
      <input ref={name_ref} />
      <button onClick={() => void do_(async () => {
        const { error } = await actions.User_set({ userId: userId_ref.current!.value, user: { name: name_ref.current!.value } })
        if (error) throw error;
        await update_userState();
      })}>Submit</button>
      <button>New User</button>
      <pre>{JSON.stringify(userState, null, 4)}</pre>
    </div>
  )
}


