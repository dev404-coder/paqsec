import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Shield, AlertTriangle, CheckCircle, Eye, EyeOff, Info } from 'lucide-react';

type CheckType = 'email' | 'password';
type ResultStatus = 'safe' | 'compromised' | null;

export function FerramentaPage() {
  const [checkType, setCheckType] = useState<CheckType>('email');
  const [inputValue, setInputValue] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [result, setResult] = useState<ResultStatus>(null);
  const [breachCount, setBreachCount] = useState(0);
  const [isChecking, setIsChecking] = useState(false);

  const handleCheck = async () => {
    if (!inputValue.trim()) return;

    setIsChecking(true);
    setResult(null);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock result - randomly generate breach status
    const isCompromised = Math.random() > 0.5;
    setResult(isCompromised ? 'compromised' : 'safe');
    setBreachCount(isCompromised ? Math.floor(Math.random() * 10) + 1 : 0);
    setIsChecking(false);
  };

  return (
    <div className="pt-20 min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0029BB]/20 via-black to-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,67,255,0.1),transparent_70%)]" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex p-4 bg-[#0043ff]/10 rounded-full mb-6">
            <Shield size={48} className="text-[#00AEFF]" />
          </div>

          <h1 className="mb-4 text-white">
            Ferramenta Gratuita — Olhar Atento
          </h1>

          <p className="text-gray-300 text-lg mb-12">
            Descubra se o seu email ou senha já apareceu em violações de dados.
          </p>

          {/* Check Type Selector */}
          <div className="flex gap-4 justify-center mb-8">
            <button
              onClick={() => {
                setCheckType('email');
                setInputValue('');
                setResult(null);
              }}
              className={`px-6 py-3 rounded-lg transition-all ${
                checkType === 'email'
                  ? 'bg-[#0043ff] text-white'
                  : 'bg-[#0043ff]/10 text-gray-400 hover:bg-[#0043ff]/20'
              }`}
            >
              Verificar Email
            </button>
            <button
              onClick={() => {
                setCheckType('password');
                setInputValue('');
                setResult(null);
              }}
              className={`px-6 py-3 rounded-lg transition-all ${
                checkType === 'password'
                  ? 'bg-[#0043ff] text-white'
                  : 'bg-[#0043ff]/10 text-gray-400 hover:bg-[#0043ff]/20'
              }`}
            >
              Verificar Palavra-passe (k-anonymity)
            </button>
          </div>

          {/* Input Area */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <input
                type={checkType === 'password' && !showPassword ? 'password' : 'text'}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={
                  checkType === 'email'
                    ? 'Digite aqui o seu email'
                    : 'Digite aqui a sua senha'
                }
                className="w-full px-6 py-4 bg-[#0029BB]/20 border border-[#0043ff]/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#00AEFF] transition-colors"
                onKeyPress={(e) => e.key === 'Enter' && handleCheck()}
              />
              {checkType === 'password' && (
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              )}
            </div>

            <button
              onClick={handleCheck}
              disabled={!inputValue.trim() || isChecking}
              className="w-full mt-4 px-8 py-4 bg-gradient-to-r from-[#0043ff] to-[#00AEFF] text-white rounded-lg hover:shadow-[0_0_40px_rgba(0,174,255,0.5)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isChecking ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Verificando...
                </>
              ) : (
                <>
                  <Search size={20} />
                  Verificar Vazamento
                </>
              )}
            </button>

            <p className="text-gray-500 mt-4 text-sm">
              Ao utilizar esta ferramenta concorda com o nosso aviso de privacidade.
            </p>
          </div>

          <div className="text-[#00AEFF]">
            PAQ SEC • Radar
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-gradient-to-b from-black to-[#0029BB]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="min-h-[300px] p-8 bg-[#0029BB]/10 border border-[#0043ff]/30 rounded-xl">
            {result === null ? (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                <Info size={48} className="text-gray-600" />
                <p className="text-gray-400">
                  Os resultados da sua verificação irão aparecer aqui.
                </p>
              </div>
            ) : result === 'safe' ? (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                <CheckCircle size={64} className="text-green-500" />
                <h3 className="text-white">
                  Boa Notícia!
                </h3>
                <p className="text-gray-300">
                  {checkType === 'email'
                    ? 'O seu email não foi encontrado em nenhuma violação conhecida.'
                    : 'A sua senha não foi encontrada em bases de dados vazadas.'}
                </p>
                <p className="text-gray-400 text-sm">
                  Mesmo assim, recomendamos que utilize senhas fortes e únicas para cada serviço.
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                <AlertTriangle size={64} className="text-[#EE1216]" />
                <h3 className="text-white">
                  Atenção Necessária!
                </h3>
                <p className="text-gray-300">
                  {checkType === 'email'
                    ? `O seu email foi encontrado em ${breachCount} violação${breachCount > 1 ? 'ões' : ''} de dados.`
                    : `Esta senha foi encontrada em ${breachCount} violação${breachCount > 1 ? 'ões' : ''} conhecidas.`}
                </p>
                <div className="mt-4 p-4 bg-[#EE1216]/10 border border-[#EE1216]/30 rounded-lg max-w-md">
                  <p className="text-gray-300 text-sm">
                    <strong>Recomendações:</strong>
                  </p>
                  <ul className="text-gray-400 text-sm text-left mt-2 space-y-1">
                    <li>• Altere a sua senha imediatamente</li>
                    <li>• Ative autenticação de dois fatores</li>
                    <li>• Use senhas únicas para cada serviço</li>
                    <li>• Considere usar um gerenciador de senhas</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          {result && (
            <div className="text-center mt-8">
              <Link
                to="/servicos"
                className="inline-flex items-center gap-2 text-[#00AEFF] hover:underline"
              >
                Explorar soluções
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-white text-center">
            Por que esta ferramenta é importante?
          </h2>

          <div className="space-y-6 text-gray-300 leading-relaxed">
            <p>
              Todos os dias, milhões de credenciais são expostas em vazamentos de dados, muitas vezes 
              sem que os usuários percebam. Isso permite que criminosos explorem essas informações para 
              realizar golpes, sequestro de contas ou até fraudes financeiras.
            </p>

            <p>
              Com esta ferramenta gratuita, você pode verificar rapidamente se o seu e-mail já foi 
              comprometido em alguma violação conhecida — e obter dicas práticas para fortalecer sua 
              segurança digital antes que seja tarde.
            </p>

            <div className="mt-8 p-6 bg-gradient-to-r from-[#0043ff]/10 to-[#00AEFF]/10 border border-[#0043ff]/30 rounded-xl">
              <h3 className="text-white mb-4">
                Proteção Empresarial
              </h3>
              <p className="text-gray-300 mb-4">
                Se você é responsável pela segurança da sua empresa, oferecemos soluções completas de 
                monitoramento contínuo, threat intelligence e resposta a incidentes.
              </p>
              <Link
                to="/servicos"
                className="inline-flex items-center gap-2 text-[#00AEFF] hover:underline"
              >
                Conheça nossos serviços empresariais
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
