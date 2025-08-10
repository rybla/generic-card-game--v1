// import { actions } from "astro:actions";
// import { useEffect, useRef, useState } from "react"
// import { do_ } from "../utility";
// import { UserState } from "../ontology";

// export function ActionTest_User_create() {
//   const [users, set_users] = useState<Record<string, UserState>>({})
//   const [output, set_output] = useState<string | undefined>()
//   const name_ref = useRef<HTMLInputElement>(null)

//   async function update_users() {
//     const { data, error } = await actions.User_getAll({});
//     if (error) throw error
//     set_users(data)
//   }

//   useEffect(() => void update_users(), [])

//   return <div>
//     <div>
//       <input ref={name_ref} />
//       <button onClick={() => void do_(async () => {
//         const { data: output, error } = await actions.User_create({ user: { name: name_ref.current!.value } })
//         if (error) throw error
//         set_output(output)
//         await update_users()
//       })}>
//         run
//       </button>
//       <div>output: {output}</div>
//     </div>

//     <div>
//       <pre>{JSON.stringify(users, null, 2)}</pre>
//     </div>
//   </div>
// }
