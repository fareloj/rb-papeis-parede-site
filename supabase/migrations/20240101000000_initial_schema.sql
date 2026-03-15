-- criar tabela categorias
CREATE TABLE IF NOT EXISTS categorias (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL
);

-- inserir dados iniciais de categorias
INSERT INTO categorias (nome, slug) VALUES 
('Residencial', 'residencial'),
('Comercial', 'comercial'),
('Escritório', 'escritorio'),
('Quarto', 'quarto'),
('Sala', 'sala'),
('Cozinha', 'cozinha')
ON CONFLICT (slug) DO NOTHING;

-- criar tabela projetos
CREATE TABLE IF NOT EXISTS projetos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT NOT NULL,
    categoria_id UUID REFERENCES categorias(id),
    data_conclusao DATE,
    ativo BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- criar tabela imagens_projetos
CREATE TABLE IF NOT EXISTS imagens_projetos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    projeto_id UUID REFERENCES projetos(id) ON DELETE CASCADE,
    url_imagem TEXT NOT NULL,
    principal BOOLEAN DEFAULT false,
    descricao TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- criar tabela produtos (para a loja)
CREATE TABLE IF NOT EXISTS produtos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome VARCHAR(255) NOT NULL,
    descricao TEXT NOT NULL,
    url_imagem TEXT NOT NULL,
    categoria_loja VARCHAR(100) NOT NULL,
    ativo BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- criar tabela orcamentos
CREATE TABLE IF NOT EXISTS orcamentos (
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
CREATE INDEX IF NOT EXISTS idx_projetos_categoria ON projetos(categoria_id);
CREATE INDEX IF NOT EXISTS idx_projetos_ativo ON projetos(ativo);
CREATE INDEX IF NOT EXISTS idx_projetos_data ON projetos(data_conclusao DESC);
CREATE INDEX IF NOT EXISTS idx_imagens_projeto ON imagens_projetos(projeto_id);
CREATE INDEX IF NOT EXISTS idx_produtos_categoria ON produtos(categoria_loja);
CREATE INDEX IF NOT EXISTS idx_produtos_ativo ON produtos(ativo);
CREATE INDEX IF NOT EXISTS idx_orcamentos_status ON orcamentos(status);
CREATE INDEX IF NOT EXISTS idx_orcamentos_created_at ON orcamentos(created_at DESC);

-- Habilitar RLS (Row Level Security)
ALTER TABLE categorias ENABLE ROW LEVEL SECURITY;
ALTER TABLE projetos ENABLE ROW LEVEL SECURITY;
ALTER TABLE imagens_projetos ENABLE ROW LEVEL SECURITY;
ALTER TABLE produtos ENABLE ROW LEVEL SECURITY;
ALTER TABLE orcamentos ENABLE ROW LEVEL SECURITY;

-- Permissões
-- Conceder acesso público para leitura de projetos, categorias, imagens e produtos
GRANT SELECT ON projetos TO anon, authenticated;
GRANT SELECT ON categorias TO anon, authenticated;
GRANT SELECT ON imagens_projetos TO anon, authenticated;
GRANT SELECT ON produtos TO anon, authenticated;

-- Permitir que anonimos criem orçamentos
GRANT INSERT ON orcamentos TO anon, authenticated;

-- Políticas de Segurança (Policies)

-- Categorias: Leitura pública, Escrita restrita (apenas admin/service_role implicitamente)
CREATE POLICY "Categorias são visíveis para todos" ON categorias
    FOR SELECT USING (true);

-- Projetos: Leitura pública (apenas ativos), Escrita restrita
CREATE POLICY "Projetos ativos são visíveis para todos" ON projetos
    FOR SELECT USING (ativo = true);

-- Imagens de Projetos: Leitura pública, Escrita restrita
CREATE POLICY "Imagens de projetos são visíveis para todos" ON imagens_projetos
    FOR SELECT USING (true);

-- Produtos: Leitura pública (apenas ativos), Escrita restrita
CREATE POLICY "Produtos ativos são visíveis para todos" ON produtos
    FOR SELECT USING (ativo = true);

-- Orçamentos: Inserção pública, Leitura restrita (apenas authenticated/admin)
CREATE POLICY "Qualquer um pode solicitar orçamento" ON orcamentos
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Apenas usuários autenticados podem ver orçamentos" ON orcamentos
    FOR SELECT TO authenticated USING (true);

-- Inserir dados iniciais de produtos para a loja
INSERT INTO produtos (nome, descricao, url_imagem, categoria_loja) VALUES 
('Coleção Elegance', 'Sofisticação atemporal para transformar seus ambientes.', '/store/wiler.png', 'Papéis de Parede Kan Tai'),
('Coleção Harmonia', 'Equilíbrio perfeito entre cores e texturas naturais.', '/store/202363-1200-auto.webp', 'Papéis de Parede Wiler-K'),
('Cantoneira de Acabamento PVC', 'Proteção e acabamento perfeito para cantos de parede.', '/store/cantoneira-pvc.jpeg', 'Cantoneiras e Acabamentos'),
('Cola Especial para Papel de Parede', 'Alta aderência e antimofo. Rende até 5 rolos.', '/store/shopping.webp', 'Colas e Acessórios')
ON CONFLICT DO NOTHING;
