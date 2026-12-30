import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { AdventureHeader } from "@/components/adventure-header"
import { TrelloBoard } from "@/components/trello-board"
import { TasksSidebar } from "@/components/tasks-sidebar"

interface AdventurePageProps {
  params: Promise<{ id: string }>
}

export default async function AdventurePage({ params }: AdventurePageProps) {
  // export: torna disponivel para outros arquivos
  // default: define o export como padrao da pagina
  // async permite usar await dentro da função (async-await)
  // function adventurePage: declara o componente
  // {{params}}: desestrutura a propriedade params recebida pelo componente
  // AdventurePageProps: informa qual estrutura o params tem que seguir
  const { id } = await params // Aqui eu tiro exatamente o Id de dentro de params
  const supabase = await createClient() // simples await-async

  const { data, error } = await supabase.auth.getUser() // basicamente puxando o retorno de getUser (como uma tuple em python)
  // equivalente:
  // const result = await supabase.auth.getUser()
  // const data = result.data
  // const error = result.error

  if (error || !data?.user) { // ta auto explicativo isso aqui
    redirect("/auth/login")
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, username, display_name, email")
    .eq("id", data.user.id)
    .single()

  const { data: adventure, error: adventureError } = await supabase.from("adventures").select("*").eq("id", id).single()

  if (adventureError || !adventure) {
    redirect("/dashboard")
  }

  const { data: membership } = await supabase // data é o que o supabase retorna, membership é o nome transformado
    .from("adventure_members") // table name
    .select("role") // o que ele vai retornar
    .eq("adventure_id", id) // da match no id de adventure
    .eq("profile_id", data.user.id) // da match no id de profile
    .single() // espera somente uma linha

  if (!membership && adventure.creator_id !== data.user.id) {
    redirect("/dashboard")
  }

  const { data: chapters } = await supabase
    .from("chapters")
    .select("*")
    .eq("adventure_id", id)
    .order("order_index", { ascending: true })

  const { data: sidebarTasks } = await supabase
    .from("tasks")
    .select("*")
    .eq("adventure_id", id)
    .is("chapter_id", null)
    .order("order_index", { ascending: true })

  const { data: chapterTasks } = await supabase
    .from("tasks")
    .select("*")
    .eq("adventure_id", id)
    .not("chapter_id", "is", null)
    .order("order_index", { ascending: true })

  return (
    <div className="h-screen bg-background flex flex-col">
      <AdventureHeader adventure={adventure} profile={profile} />
      <div className="flex-1 flex overflow-hidden">
        <TasksSidebar adventure={adventure} tasks={sidebarTasks || []} />
        <main className="flex-1 overflow-auto">
          <TrelloBoard adventure={adventure} chapters={chapters || []} entries={chapterTasks || []} />
        </main>
      </div>
    </div>
  )
}
