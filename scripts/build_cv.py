"""Build the Portuguese and English ATS-readable PDF résumés.
Run with Python 3 and reportlab: python scripts/build_cv.py
"""
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether, HRFlowable
from xml.sax.saxutils import escape
import shutil

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "static" / "documents"
OUT.mkdir(parents=True, exist_ok=True)
INK = colors.HexColor("#252c26")
MUTED = colors.HexColor("#59615a")
OLIVE = colors.HexColor("#465a45")
LINE = colors.HexColor("#d4d8d0")

styles = {
    "name": ParagraphStyle("Name", fontName="Helvetica-Bold", fontSize=23, leading=25, textColor=INK, spaceAfter=3),
    "headline": ParagraphStyle("Headline", fontName="Helvetica-Bold", fontSize=11, leading=14, textColor=OLIVE, spaceAfter=5),
    "contact": ParagraphStyle("Contact", fontName="Helvetica", fontSize=9, leading=12, textColor=MUTED, spaceAfter=6),
    "section": ParagraphStyle("Section", fontName="Helvetica-Bold", fontSize=10.5, leading=13, textColor=OLIVE, spaceBefore=9, spaceAfter=4),
    "body": ParagraphStyle("Body", fontName="Helvetica", fontSize=9.5, leading=13, textColor=INK, spaceAfter=3, alignment=TA_LEFT),
    "job": ParagraphStyle("Job", fontName="Helvetica-Bold", fontSize=10, leading=13, textColor=INK, spaceAfter=2),
    "dates": ParagraphStyle("Dates", fontName="Helvetica", fontSize=9, leading=11, textColor=MUTED, spaceAfter=2),
    "compact": ParagraphStyle("Compact", fontName="Helvetica", fontSize=9.3, leading=12, textColor=INK, spaceAfter=2),
}

data = {
    "pt": {
        "headline": "Desenvolvedor Full Stack | SaaS, Cloud, APIs e IA Generativa",
        "summary_title": "RESUMO PROFISSIONAL",
        "summary": "Desenvolvedor Full Stack com experiência em plataformas SaaS, sistemas cloud, APIs, integrações e automação. Atuação com Node.js, TypeScript, React, NestJS, PostgreSQL, Docker e AWS. Fundador do Reclame Cidade, plataforma digital de demandas relacionadas a serviços públicos.",
        "skills_title": "COMPETÊNCIAS TÉCNICAS",
        "skills": [
            "<b>Backend e dados:</b> Node.js, TypeScript, NestJS, Express, REST, WebSockets, PostgreSQL, Prisma, TypeORM, SQL.",
            "<b>Frontend e infraestrutura:</b> React, Next.js, Tailwind CSS, AWS, GCP, Docker, CI/CD, Git.",
            "<b>Integrações:</b> Stripe, gateways de pagamento, serviços de terceiros, IA generativa e automações."
        ],
        "experience_title": "EXPERIÊNCIA PROFISSIONAL",
        "jobs": [
            ("Intellux | Desenvolvedor Full Stack", "Jun. 2026 - atual | Remoto", "Desenvolvimento de uma plataforma SaaS de marketing digital; integração de redes sociais, automação de conteúdo e geração de texto, imagem e áudio com IA. Aplicações web, PostgreSQL, Stripe, AWS, Docker e pipelines CI/CD."),
            ("Reclame Cidade | Fundador (projeto autoral)", "Nov. 2026 - atual | reclamecidade.com", "Criação e manutenção de plataforma para registro e acompanhamento de demandas públicas, com portais de cidadãos, secretarias e administração, API, banco de dados e deploy automatizado."),
            ("Vituax | Desenvolvedor Full Stack", "Jan. 2026 - jun. 2026 | Remoto", "Produtos de infraestrutura cloud: armazenamento de arquivos, gestão de VMs e plataforma de VMs pré-pagas. Integrações de pagamentos, notas fiscais e CRM; testes, Docker e revisão de código."),
            ("CroSoften | Desenvolvedor Backend", "Mar. 2025 - fev. 2026 | Remoto", "APIs REST, WebSockets, modelagem de dados, arquitetura e cron jobs. Integrações com Stripe, Pagar.me, Asaas, Correios, SendGrid e Brevo; SOLID e Clean Code."),
            ("Pode Perguntar | Estagiário de programação", "Jun. 2024 - jan. 2025", "Aplicações web e chatbots para startup de saúde feminina com React, TypeScript, Firebase, Google Cloud Functions, IA generativa e Dialogflow.")
        ],
        "education_title": "FORMAÇÃO ACADÊMICA",
        "education": [
            "Fatec Taubaté (FATEC-SP) - Análise e Desenvolvimento de Sistemas, tecnólogo | 2024 - 2026",
            "Trybe - Desenvolvimento Web Full Stack | 2022 - 2023",
            "IFSP - Técnico integrado em Informática | 2017 - 2019"
        ],
        "certificate_title": "CERTIFICAÇÕES SELECIONADAS",
        "certificates": "Cisco: CCNA - Introduction to Networks (2026); Accenture: Python para Análise e Automação de Dados (2026); Trybe: Aceleração C# (2026); Google: Apps da Web com Firebase (2024).",
        "location": "Pindamonhangaba, SP, Brasil"
    },
    "en": {
        "headline": "Full Stack Developer | SaaS, Cloud, APIs and Generative AI",
        "summary_title": "PROFESSIONAL SUMMARY",
        "summary": "Full Stack Developer with experience in SaaS platforms, cloud systems, APIs, integrations and automation. Working with Node.js, TypeScript, React, NestJS, PostgreSQL, Docker and AWS. Founder of Reclame Cidade, a platform for public-service issues.",
        "skills_title": "TECHNICAL SKILLS",
        "skills": [
            "<b>Backend and data:</b> Node.js, TypeScript, NestJS, Express, REST, WebSockets, PostgreSQL, Prisma, TypeORM, SQL.",
            "<b>Frontend and infrastructure:</b> React, Next.js, Tailwind CSS, AWS, GCP, Docker, CI/CD, Git.",
            "<b>Integrations:</b> Stripe, payment gateways, third-party services, generative AI and automation."
        ],
        "experience_title": "PROFESSIONAL EXPERIENCE",
        "jobs": [
            ("Intellux | Full Stack Developer", "Jun. 2026 - present | Remote", "Develop a digital marketing SaaS platform integrating social channels, content automation and generative AI for text, images and audio. Web applications, PostgreSQL, Stripe, AWS, Docker and CI/CD pipelines."),
            ("Reclame Cidade | Founder (independent project)", "Nov. 2026 - present | reclamecidade.com", "Created and maintain a public-service issue reporting platform with citizen, municipal department and admin portals, API, database and automated deployment."),
            ("Vituax | Full Stack Developer", "Jan. 2026 - Jun. 2026 | Remote", "Cloud infrastructure products: file storage, VM management and prepaid VMs. Payments, invoices and CRM integrations; automated tests, Docker and code review."),
            ("CroSoften | Backend Developer", "Mar. 2025 - Feb. 2026 | Remote", "REST APIs, WebSockets, data modelling, architecture and scheduled jobs. Integrations with Stripe, Pagar.me, Asaas, shipping, SendGrid and Brevo; SOLID and Clean Code."),
            ("Pode Perguntar | Software Development Intern", "Jun. 2024 - Jan. 2025", "Web applications and chatbots for a women's health startup using React, TypeScript, Firebase, Google Cloud Functions, generative AI and Dialogflow.")
        ],
        "education_title": "EDUCATION",
        "education": [
            "Fatec Taubaté (FATEC-SP) - Systems Analysis and Development, Technology degree | 2024 - 2026",
            "Trybe - Full Stack Web Development | 2022 - 2023",
            "IFSP - Integrated Information Technology Program | 2017 - 2019"
        ],
        "certificate_title": "SELECTED CERTIFICATIONS",
        "certificates": "Cisco: CCNA - Introduction to Networks (2026); Accenture: Python for Data Analysis and Automation (2026); Trybe: C# Accelerator (2026); Google: Web Apps with Firebase (2024).",
        "location": "Pindamonhangaba, São Paulo, Brazil"
    }
}

def p(text, style="body", markup=False):
    return Paragraph(text if markup else escape(text), styles[style])

def build(lang, filename):
    d = data[lang]
    story = [
        p("Henrik Ruan Santos de Souza", "name"), p(d["headline"], "headline"),
        p(d["location"] + ' | <link href="mailto:henrik.ruan4@gmail.com">henrik.ruan4@gmail.com</link>', "contact", True),
        p('<link href="https://henriksantos.github.io/">henriksantos.github.io</link> | <link href="https://github.com/HenrikSantos">github.com/HenrikSantos</link> | <link href="https://www.linkedin.com/in/henrik-santos-dev/">linkedin.com/in/henrik-santos-dev</link>', "contact", True),
        HRFlowable(width="100%", thickness=0.9, color=LINE, spaceAfter=1),
        p(d["summary_title"], "section"), p(d["summary"]),
        p(d["skills_title"], "section"),
    ]
    story += [p(x,"compact",True) for x in d["skills"]]
    story += [p(d["experience_title"],"section")]
    for title, period, description in d["jobs"]:
        story.append(KeepTogether([p(title,"job"),p(period,"dates"),p(description),Spacer(1,1.5)]))
    story += [p(d["education_title"],"section")]
    story += [p(x,"compact") for x in d["education"]]
    story += [p(d["certificate_title"],"section"),p(d["certificates"],"compact")]
    doc = SimpleDocTemplate(str(OUT / filename), pagesize=A4, rightMargin=40, leftMargin=40, topMargin=34, bottomMargin=32, title="Henrik Ruan Santos de Souza - " + ("Currículo" if lang == "pt" else "Resume"), author="Henrik Ruan Santos de Souza")
    doc.build(story)

if __name__ == "__main__":
    build("pt", "curriculo-henrik.pdf")
    build("en", "resume-henrik.pdf")
    shutil.copyfile(OUT/"curriculo-henrik.pdf", OUT/"Currículo - Henrik Ruan Santos de Souza.pdf")
