## 1. Arquitetura do Sistema

```mermaid
graph TD
    A[Navegador do Usuário] --> B[Aplicação React]
    B --> C[Supabase SDK]
    C --> D[Serviços Supabase]
    
    subgraph "Camada de Frontend"
        B
    end
    
    subgraph "Camada de Serviços (Supabase)"
        D
        D --> E[(Banco de Dados PostgreSQL)]
        D --> F[Armazenamento de Arquivos]
        D --> G[Serviço de Email]
    end
```

## 2. Descrição das Tecnologias

- **Frontend**: React@18 + tailwindcss@3 + vite
- **Ferramenta de Inicialização**: vite-init
- **Backend**: Supabase (BaaS)
- **Banco de Dados**: PostgreSQL (via Supabase)
- **Armazenamento**: Supabase Storage (para imagens do portfolio)
- **Email**: Supabase Edge Functions (para envio de formulários)

## 3. Definições de Rotas

| Rota | Propósito |
|------|-----------|
| / | Página inicial com apresentação da empresa e destaques |
| /servicos | Página detalhando todos os serviços de instalação |
| /portfolio | Galeria de projetos realizados com filtros por categoria |
| /sobre | Informações sobre a empresa, história e equipe |
| /contato | Formulário de contato e informações de localização |

## 4. Definições de API

### 4.1 API de Portfolio

**Listar projetos do portfolio**
```
GET /api/portfolio
```

Response:
| Parâmetro | Tipo | Descrição |
|-----------|------|-------------|
| id | string | ID único do projeto |
| titulo | string | Título do projeto |
| descricao | string | Descrição detalhada |
| categoria | string | Categoria do projeto |
| imagens | array | URLs das imagens no Supabase Storage |
| data_conclusao | date | Data de conclusão do projeto |

**Exemplo de Response:**
```json
{
  "projetos": [
    {
      "id": "proj_001",
      "titulo": "Sala de Estar Moderna",
      "descricao": "Instalação de papel de parede geométrico em sala de estar",
      "categoria": "residencial",
      "imagens": ["https://storage.supabase.com/projeto1_1.jpg"],
      "data_conclusao": "2024-01-15"
    }
  ]
}
```

### 4.2 API de Contato

**Enviar formulário de orçamento**
```
POST /api/contato/orcamento
```

Request:
| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|---------------|-------------|
| nome | string | sim | Nome completo do cliente |
| email | string | sim | Email para contato |
| telefone | string | sim | Telefone com DDD |
| tipo_servico | string | sim | Tipo de serviço desejado |
| mensagem | string | sim | Detalhes do projeto |
| metragem | number | não | Metragem aproximada em m² |

**Exemplo de Request:**
```json
{
  "nome": "João Silva",
  "email": "joao@email.com",
  "telefone": "(11) 98765-4321",
  "tipo_servico": "instalacao_completa",
  "mensagem": "Quero instalar papel de parede na sala e nos quartos",
  "metragem": 120
}
```

## 5. Arquitetura do Servidor

```mermaid
graph TD
    A[Cliente / Frontend] --> B[Supabase Edge Functions]
    B --> C[Validação de Dados]
    C --> D[Supabase Database]
    B --> E[Supabase Email Service]
    
    subgraph "Serviços Supabase"
        B
        C
        E
    end
    
    subgraph "Camada de Dados"
        D
    end
```

## 6. Modelo de Dados

### 6.1 Definição do Modelo de Dados

```mermaid
erDiagram
    PROJETO ||--o{ IMAGEM_PROJETO : contém
    CATEGORIA ||--o{ PROJETO : classifica
    ORCAMENTO ||--o{ SERVICO_SOLICITADO : inclui
    
    PROJETO {
        string id PK
        string titulo
        string descricao
        string categoria_id FK
        date data_conclusao
        boolean ativo
        timestamp created_at
    }
    
    IMAGEM_PROJETO {
        string id PK
        string projeto_id FK
        string url_imagem
        boolean principal
        string descricao
    }
    
    CATEGORIA {
        string id PK
        string nome
        string slug
    }
    
    ORCAMENTO {
        string id PK
        string nome_cliente
        string email_cliente
        string telefone_cliente
        string mensagem
        number metragem
        string status
        timestamp created_at
    }
    
    SERVICO_SOLICITADO {
        string id PK
        string orcamento_id FK
        string tipo_servico
        string descricao
    }
```

### 6.2 Linguagem de Definição de Dados (DDL)

**Tabela de Projetos (projetos)**
```sql
-- criar tabela
CREATE TABLE projetos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT NOT NULL,
    categoria_id UUID REFERENCES categorias(id),
    data_conclusao DATE,
    ativo BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- criar índices
CREATE INDEX idx_projetos_categoria ON projetos(categoria_id);
CREATE INDEX idx_projetos_ativo ON projetos(ativo);
CREATE INDEX idx_projetos_data ON projetos(data_conclusao DESC);
```

**Tabela de Categorias (categorias)**
```sql
-- criar tabela
CREATE TABLE categorias (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL
);

-- inserir dados iniciais
INSERT INTO categorias (nome, slug) VALUES 
('Residencial', 'residencial'),
('Comercial', 'comercial'),
('Escritório', 'escritorio'),
('Quarto', 'quarto'),
('Sala', 'sala'),
('Cozinha', 'cozinha');
```

**Tabela de Orçamentos (orcamentos)**
```sql
-- criar tabela
CREATE TABLE orcamentos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome_cliente VARCHAR(255) NOT NULL,
    email_cliente VARCHAR(255) NOT NULL,
    telefone_cliente VARCHAR(50) NOT NULL,
    mensagem TEXT NOT NULL,
    metragem DECIMAL(10,2),
    status VARCHAR(50) DEFAULT 'pendente' CHECK (status IN ('pendente', 'respondido', 'convertido')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- criar índices
CREATE INDEX idx_orcamentos_status ON orcamentos(status);
CREATE INDEX idx_orcamentos_created_at ON orcamentos(created_at DESC);
```

**Permissões Supabase**
```sql
-- Conceder acesso público para leitura de projetos e categorias
GRANT SELECT ON projetos TO anon;
GRANT SELECT ON categorias TO anon;
GRANT SELECT ON imagens_projetos TO anon;

-- Conceder acesso completo para usuários autenticados (admin)
GRANT ALL PRIVILEGES ON projetos TO authenticated;
GRANT ALL PRIVILEGES ON categorias TO authenticated;
GRANT ALL PRIVILEGES ON orcamentos TO authenticated;
GRANT ALL PRIVILEGES ON imagens_projetos TO authenticated;
```