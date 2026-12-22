/** Job-title words across en, pt-BR and es, so title alignment ignores language and grammatical gender. */
export interface TitleWord {
  /** Canonical English form, lowercase. */
  id: string
  /** Every form that means the same: gendered pt-BR and es forms, abbreviations ("sr", "jr", "eng", "mgr", "dev"). Lowercase. */
  forms: string[]
}

/*
 * The id is a form too and is not repeated in `forms`.
 * Forms are unique after stripping accents, so an accented spelling that only differs by its accents is left out:
 * "senior" covers "sênior" and "sénior", "junior" covers "júnior", "técnico" covers "tecnico".
 * Words written the same in all three languages ("designer", "trainee", "marketing") need no entry unless they have
 * abbreviations or are seniority words.
 * Spanish titles say "senior" or "Sr.", never "señor" (which means "Mr."), so "señor" is not a form.
 * Two-word forms such as "semi senior" or "full stack" are not listed: match them as the hyphenated or joined form.
 */
export const TITLE_WORDS: TitleWord[] = [
  // ── Seniority and level ──────────────────────────────────────────────────
  { id: "intern", forms: ["internship", "estagiário", "estagiária", "estágio", "pasante", "pasantía", "becario", "becaria", "practicante"] },
  { id: "trainee", forms: [] },
  { id: "apprentice", forms: ["aprendiz"] },
  { id: "junior", forms: ["jr", "jnr"] },
  { id: "mid-level", forms: ["mid", "pleno", "semi-senior", "semisenior", "ssr", "intermediate"] },
  { id: "senior", forms: ["sr", "snr"] },
  { id: "staff", forms: [] },
  { id: "principal", forms: [] },
  { id: "lead", forms: ["leader", "líder"] },
  { id: "head", forms: ["chief", "chefe", "jefe", "jefa"] },
  { id: "director", forms: ["diretor", "diretora", "directora", "dir"] },
  { id: "vp", forms: ["vice-president", "vice-presidente", "vicepresidente", "vicepresidenta", "vice"] },
  { id: "president", forms: ["presidente", "presidenta"] },
  { id: "manager", forms: ["mgr", "gerente", "gestor", "gestora"] },
  { id: "coordinator", forms: ["coord", "coordenador", "coordenadora", "coordinador", "coordinadora"] },
  { id: "supervisor", forms: ["supervisora", "encarregado", "encarregada", "encargado", "encargada"] },
  { id: "assistant", forms: ["asst", "assistente", "asistente", "auxiliar", "ajudante", "ayudante", "helper"] },
  { id: "associate", forms: ["assoc", "associado", "associada", "asociado", "asociada"] },
  { id: "analyst", forms: ["analista"] },
  { id: "specialist", forms: ["especialista"] },
  { id: "consultant", forms: ["consultor", "consultora"] },
  { id: "executive", forms: ["exec", "executivo", "executiva", "ejecutivo", "ejecutiva"] },
  { id: "officer", forms: ["oficial"] },
  { id: "founder", forms: ["co-founder", "cofounder", "fundador", "fundadora", "cofundador", "cofundadora"] },
  { id: "owner", forms: ["proprietário", "proprietária", "dono", "dona", "propietario", "propietaria", "dueño", "dueña"] },
  { id: "partner", forms: ["sócio", "sócia"] },
  { id: "freelancer", forms: ["freelance", "autônomo", "autônoma"] },

  // ── Roles ────────────────────────────────────────────────────────────────
  {
    id: "developer",
    forms: ["dev", "programmer", "desenvolvedor", "desenvolvedora", "programador", "programadora", "desarrollador", "desarrolladora"],
  },
  { id: "engineer", forms: ["eng", "engr", "engenheiro", "engenheira", "ingeniero", "ingeniera"] },
  { id: "architect", forms: ["arquiteto", "arquiteta", "arquitecto", "arquitecta"] },
  { id: "designer", forms: ["diseñador", "diseñadora"] },
  { id: "scientist", forms: ["cientista", "científico", "científica"] },
  { id: "researcher", forms: ["pesquisador", "pesquisadora", "investigador", "investigadora"] },
  { id: "administrator", forms: ["admin", "administrador", "administradora"] },
  { id: "technician", forms: ["técnico", "técnica"] },
  { id: "operator", forms: ["operador", "operadora"] },
  { id: "agent", forms: ["agente"] },
  { id: "representative", forms: ["rep", "representante"] },
  { id: "salesperson", forms: ["seller", "vendedor", "vendedora"] },
  { id: "buyer", forms: ["comprador", "compradora"] },
  { id: "recruiter", forms: ["recrutador", "recrutadora", "reclutador", "reclutadora"] },
  { id: "accountant", forms: ["contador", "contadora", "contable"] },
  { id: "auditor", forms: ["auditora"] },
  { id: "economist", forms: ["economista"] },
  { id: "statistician", forms: ["estatístico", "estatística", "estadístico", "estadística"] },
  { id: "planner", forms: ["planejador", "planejadora", "planificador", "planificadora"] },
  { id: "writer", forms: ["redator", "redatora", "redactor", "redactora", "escritor", "escritora"] },
  { id: "editor", forms: ["editora"] },
  { id: "translator", forms: ["tradutor", "tradutora", "traductor", "traductora"] },
  { id: "journalist", forms: ["jornalista", "periodista"] },
  { id: "photographer", forms: ["fotógrafo", "fotógrafa"] },
  { id: "lawyer", forms: ["attorney", "advogado", "advogada", "abogado", "abogada"] },
  { id: "secretary", forms: ["secretário", "secretária"] },
  { id: "receptionist", forms: ["recepcionista"] },
  { id: "attendant", forms: ["atendente"] },
  { id: "cashier", forms: ["caixa", "cajero", "cajera"] },
  { id: "waiter", forms: ["waitress", "garçom", "garçonete", "mesero", "mesera", "camarero", "camarera"] },
  { id: "cook", forms: ["cozinheiro", "cozinheira", "cocinero", "cocinera"] },
  { id: "driver", forms: ["motorista", "conductor", "conductora", "chofer"] },
  { id: "electrician", forms: ["eletricista", "electricista"] },
  { id: "nurse", forms: ["rn", "enfermeiro", "enfermeira", "enfermero", "enfermera"] },
  { id: "physician", forms: ["doctor", "médico", "médica"] },
  { id: "pharmacist", forms: ["farmacêutico", "farmacêutica"] },
  { id: "psychologist", forms: ["psicólogo", "psicóloga"] },
  { id: "physiotherapist", forms: ["physiotherapy", "fisioterapeuta"] },
  { id: "caregiver", forms: ["cuidador", "cuidadora"] },
  { id: "dentist", forms: ["dentista"] },
  { id: "nutritionist", forms: ["nutricionista"] },
  { id: "veterinarian", forms: ["vet", "veterinário", "veterinária"] },
  // pt "professor" is any teacher, not only a university one.
  { id: "teacher", forms: ["professor", "professora", "profesor", "profesora", "docente", "educador", "educadora"] },
  { id: "instructor", forms: ["instrutor", "instrutora", "instructora"] },
  { id: "tutor", forms: ["tutora"] },

  // ── Areas and qualifiers ─────────────────────────────────────────────────
  { id: "software", forms: [] },
  { id: "frontend", forms: ["front-end", "front"] },
  { id: "backend", forms: ["back-end", "back"] },
  { id: "fullstack", forms: ["full-stack"] },
  { id: "data", forms: ["dados", "datos"] },
  { id: "science", forms: ["ciência"] },
  { id: "engineering", forms: ["engenharia", "ingeniería"] },
  { id: "design", forms: ["diseño"] },
  { id: "architecture", forms: ["arquitetura", "arquitectura"] },
  { id: "product", forms: ["produto", "producto", "produtos", "productos"] },
  { id: "project", forms: ["projects", "projeto", "projetos", "proyecto", "proyectos"] },
  { id: "program", forms: ["programme", "programa"] },
  { id: "technology", forms: ["tech", "it", "ti", "tecnologia"] },
  { id: "systems", forms: ["system", "sistemas"] },
  { id: "network", forms: ["networks", "redes"] },
  { id: "infrastructure", forms: ["infra", "infraestrutura", "infraestructura"] },
  { id: "security", forms: ["segurança", "seguridad"] },
  { id: "cloud", forms: ["nuvem", "nube"] },
  { id: "quality", forms: ["qualidade", "calidad"] },
  { id: "support", forms: ["suporte", "soporte"] },
  { id: "service", forms: ["services", "serviço", "serviços", "servicio", "servicios", "atendimento", "atención"] },
  { id: "customer", forms: ["customers", "cliente", "clientes"] },
  { id: "success", forms: ["sucesso", "éxito"] },
  { id: "account", forms: ["accounts", "conta", "contas", "cuenta", "cuentas"] },
  { id: "sales", forms: ["vendas", "ventas", "comercial"] },
  { id: "business", forms: ["negócios"] },
  { id: "development", forms: ["desenvolvimento", "desarrollo"] },
  { id: "finance", forms: ["financial", "finanças", "financeiro", "financeira", "finanzas", "financiero", "financiera"] },
  { id: "accounting", forms: ["contabilidade", "contabilidad"] },
  { id: "hr", forms: ["rh", "rrhh"] },
  { id: "operations", forms: ["ops", "operações", "operaciones"] },
  { id: "logistics", forms: ["logística"] },
  { id: "purchasing", forms: ["procurement", "compras", "suprimentos"] },
  { id: "warehouse", forms: ["armazém", "almoxarifado", "almacén"] },
  { id: "inventory", forms: ["stock", "estoque", "inventário"] },
  { id: "production", forms: ["produção", "producción"] },
  { id: "maintenance", forms: ["manutenção", "mantenimiento"] },
  { id: "planning", forms: ["planejamento", "planificación", "planeación"] },
  { id: "management", forms: ["gestão", "gestión", "gerência"] },
  { id: "content", forms: ["conteúdo", "contenido"] },
  { id: "media", forms: ["mídia", "medios"] },
  { id: "legal", forms: ["jurídico", "jurídica"] },
  { id: "nursing", forms: ["enfermagem", "enfermería"] },
  { id: "mechanical", forms: ["mechanic", "mecânico", "mecânica"] },
  { id: "electrical", forms: ["elétrico", "elétrica", "eléctrico", "eléctrica"] },
  { id: "chemical", forms: ["chemist", "químico", "química"] },
  { id: "solutions", forms: ["solution", "soluções", "soluciones"] },
  { id: "platform", forms: ["platforms", "plataforma"] },
]

/** Ids in TITLE_WORDS that describe level rather than role, for comparing seniority separately. */
export const SENIORITY_WORD_IDS: ReadonlySet<string> = new Set([
  "intern", "trainee", "apprentice", "junior", "mid-level", "senior", "staff", "principal", "lead", "head", "director",
  "vp", "president",
])
