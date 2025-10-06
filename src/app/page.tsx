import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  Mic,
  Globe,
  Zap,
  Brain,
  Users,
  Building2,
  Code,
  Play,
  Download,
  Settings,
  Sparkles,
  Volume2,
  Languages,
  Clock,
  Shield,
  BookOpen,
  PenTool,
  Headphones
} from "lucide-react"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Mic className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                KiStudio
              </h1>
            </div>
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
              Start Gratis Prøve
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Badge className="mb-6 bg-purple-100 text-purple-800 hover:bg-purple-200">
              <Sparkles className="h-4 w-4 mr-2" />
              Avansert AI-Stemmekloning
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 bg-clip-text text-transparent">
              Profesjonell AI-Stemmekloning for Kreative Fagfolk
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              KiStudio tilbyr avansert AI-stemmekloning basert på MiniMax Speech-02-modellene.
              Klon stemmer med bare 5-10 sekunder ren lyd og oppnå opptil 99% vokal likhet med naturtro syntetisk tale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                <Play className="h-5 w-5 mr-2" />
                Start Stemmekloning
              </Button>
              <Button size="lg" variant="outline">
                <Volume2 className="h-5 w-5 mr-2" />
                Hør Stemmeprøver
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Audio Samples Section */}
      <section className="py-16 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Hør Kvalitetsforskjellen</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Opplev den utrolige kvaliteten til KiStudio sin AI-stemmekloning. Sammenlign originale stemmer med våre klonede versjoner.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Norwegian Sample */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">NO</span>
                  </div>
                  <h3 className="text-xl font-semibold">Norsk Stemmeprøve</h3>
                  <p className="text-slate-600">Profesjonell lydbokforteller</p>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-slate-700">Original Stemme</span>
                      <Badge variant="outline">5 sek opptak</Badge>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button size="sm" className="bg-slate-600 hover:bg-slate-700">
                        <Play className="h-4 w-4" />
                      </Button>
                      <div className="flex-1 bg-slate-200 rounded-full h-2">
                        <div className="bg-slate-600 h-2 rounded-full w-0 transition-all duration-300"></div>
                      </div>
                      <span className="text-sm text-slate-500">0:05</span>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-purple-700">KiStudio Klon</span>
                      <Badge className="bg-purple-100 text-purple-800">99% likhet</Badge>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                        <Play className="h-4 w-4" />
                      </Button>
                      <div className="flex-1 bg-purple-200 rounded-full h-2">
                        <div className="bg-purple-600 h-2 rounded-full w-0 transition-all duration-300"></div>
                      </div>
                      <span className="text-sm text-purple-600">0:12</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-600 italic">
                    "Velkommen til en fantastisk reise gjennom norsk litteratur. Denne historien vil ta deg med på et eventyr..."
                  </p>
                </div>
              </div>

              {/* Swedish Sample */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">SV</span>
                  </div>
                  <h3 className="text-xl font-semibold">Svensk Stemmeprøve</h3>
                  <p className="text-slate-600">Podcast-vert</p>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-slate-700">Original Röst</span>
                      <Badge variant="outline">7 sek opptak</Badge>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button size="sm" className="bg-slate-600 hover:bg-slate-700">
                        <Play className="h-4 w-4" />
                      </Button>
                      <div className="flex-1 bg-slate-200 rounded-full h-2">
                        <div className="bg-slate-600 h-2 rounded-full w-0 transition-all duration-300"></div>
                      </div>
                      <span className="text-sm text-slate-500">0:07</span>
                    </div>
                  </div>

                  <div className="bg-yellow-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-yellow-700">KiStudio Klon</span>
                      <Badge className="bg-yellow-100 text-yellow-800">98% likhet</Badge>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700">
                        <Play className="h-4 w-4" />
                      </Button>
                      <div className="flex-1 bg-yellow-200 rounded-full h-2">
                        <div className="bg-yellow-600 h-2 rounded-full w-0 transition-all duration-300"></div>
                      </div>
                      <span className="text-sm text-yellow-600">0:15</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-600 italic">
                    "Hej och välkommen till vår podcast! Idag ska vi prata om framtidens teknologi och hur AI förändrar vårt sätt att arbeta..."
                  </p>
                </div>
              </div>

              {/* English Sample */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">EN</span>
                  </div>
                  <h3 className="text-xl font-semibold">English Voice Sample</h3>
                  <p className="text-slate-600">Professional narrator</p>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-slate-700">Original Voice</span>
                      <Badge variant="outline">6 sek recording</Badge>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button size="sm" className="bg-slate-600 hover:bg-slate-700">
                        <Play className="h-4 w-4" />
                      </Button>
                      <div className="flex-1 bg-slate-200 rounded-full h-2">
                        <div className="bg-slate-600 h-2 rounded-full w-0 transition-all duration-300"></div>
                      </div>
                      <span className="text-sm text-slate-500">0:06</span>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-blue-700">KiStudio Clone</span>
                      <Badge className="bg-blue-100 text-blue-800">99% similarity</Badge>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <Play className="h-4 w-4" />
                      </Button>
                      <div className="flex-1 bg-blue-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full w-0 transition-all duration-300"></div>
                      </div>
                      <span className="text-sm text-blue-600">0:18</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-600 italic">
                    "Welcome to this fascinating journey through the world of artificial intelligence. Today we'll explore how technology is reshaping creative industries..."
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <div className="bg-white rounded-2xl p-6 shadow-lg max-w-2xl mx-auto">
                <h3 className="text-xl font-semibold mb-4">Teknisk Informasjon</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-600">Modell:</span>
                      <span className="font-medium">Speech-02-HD</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-600">Opptak lengde:</span>
                      <span className="font-medium">5-7 sekunder</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-slate-600">Vokal likhet:</span>
                      <span className="font-medium text-green-600">98-99%</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-600">Format:</span>
                      <span className="font-medium">WAV 48kHz</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-600">Prosessering:</span>
                      <span className="font-medium">&lt; 30 sekunder</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-slate-600">Støy reduksjon:</span>
                      <span className="font-medium text-green-600">Automatisk</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Viktige Funksjoner</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Kraftige verktøy for profesjonell stemmekloning med MiniMax Speech-02 teknologi
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-2 hover:border-purple-200 transition-colors">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-lg">5-10 Sekunder Kloning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 text-center">
                  Klon stemmer med bare 5-10 sekunder ren lyd og oppnå opptil 99% vokal likhet
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Languages className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-lg">300+ Stemmer</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 text-center">
                  Stort stemmebibliotek med over 300 autentiske stemmer på tvers av mer enn 30 språk
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-green-200 transition-colors">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Settings className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-lg">Justerbare Parametere</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 text-center">
                  Juster emosjon, volum, taletempo og velg ulike utdataformater som FLAC, WAV, MP3
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-orange-200 transition-colors">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle className="text-lg">Sanntidsstrømming</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 text-center">
                  Støtter sanntidsstrømming med høy samtidighetskapasitet og lav latens
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Technical Models */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">MiniMax Speech-02 Modeller</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Velg mellom to spesialiserte modeller optimalisert for ulike profesjonelle bruksområder
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-2 border-purple-200">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                    <Shield className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Speech-02-HD</CardTitle>
                    <CardDescription>Høyoppløst Kvalitetsmodell</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2"></div>
                    <span>Høyoppløste lydbøker og realistiske stemmer</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2"></div>
                    <span>Oppnår opptil 99% vokal likhet</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2"></div>
                    <span>Perfekt for profesjonelle produksjoner</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-200">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Speech-02-Turbo</CardTitle>
                    <CardDescription>Sanntids Hastighetsmodell</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                    <span>Sanntidsbruk med lav latens</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                    <span>Støtter opptil 5000 tegn i sanntid</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                    <span>Asynkron behandling av lange tekster</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Enkel Arbeidsflyt</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Fire enkle trinn fra lydklipp til profesjonell stemmekloning
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-purple-600">1</span>
                </div>
                <h3 className="font-semibold mb-2">Last Opp Lydklipp</h3>
                <p className="text-slate-600 text-sm">Last opp et 10-sekunders lydklipp av ren lyd</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">2</span>
                </div>
                <h3 className="font-semibold mb-2">Velg Modell</h3>
                <p className="text-slate-600 text-sm">Velg mellom HD eller Turbo modell</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-green-600">3</span>
                </div>
                <h3 className="font-semibold mb-2">Still Inn Parametere</h3>
                <p className="text-slate-600 text-sm">Juster hastighet, tonehøyde og følelser</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-orange-600">4</span>
                </div>
                <h3 className="font-semibold mb-2">Generer og Last Ned</h3>
                <p className="text-slate-600 text-sm">Generer og last ned den klonede stemmen</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Bruksområder for Kreative Fagfolk</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Profesjonelle løsninger for enkeltpersoner og bedrifter med rask produksjon og realistisk resultat
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <BookOpen className="h-8 w-8 text-purple-600" />
                  <CardTitle>Innholdsproduksjon</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-600">
                  <li>• Lydbøker og hørespill</li>
                  <li>• Podkaster og radioshow</li>
                  <li>• Voice-over for videoer</li>
                  <li>• Karakterstemmer og fortelling</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Building2 className="h-8 w-8 text-blue-600" />
                  <CardTitle>Bedriftsløsninger</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-600">
                  <li>• E-læring og kursmateriell</li>
                  <li>• Markedsføringsinnhold</li>
                  <li>• Bedriftspresentasjoner</li>
                  <li>• Kundeservice og IVR</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Headphones className="h-8 w-8 text-green-600" />
                  <CardTitle>Media og Underholdning</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-600">
                  <li>• Dubbing og oversettelse</li>
                  <li>• Spillkarakterer</li>
                  <li>• Reklameinnhold</li>
                  <li>• Musikk og lydeffekter</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Technical Innovation */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Avansert Teknologi</h2>
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-4">Null-skudd TTS-arkitektur</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                KiStudio bruker avansert Flow-VAE og lærbar taler-encoder teknologi som tillater
                én-skudds eller null-skudds stemmekloning i 32 språk med enestående kvalitet og realisme.
              </p>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-purple-600">99%</div>
                  <div className="text-sm text-slate-600">Vokal Likhet</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">32</div>
                  <div className="text-sm text-slate-600">Språk Støttet</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">300+</div>
                  <div className="text-sm text-slate-600">Stemmer Tilgjengelig</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Language Support */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Nordisk Språkfokus</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Spesielt rettet mot det nordiske markedet med høykvalitets språkstøtte
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">NO</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Norsk</h3>
                <p className="text-slate-600">Bokmål og Nynorsk</p>
                <p className="text-sm text-slate-500 mt-2">Perfekt for norske lydbøker og podcaster</p>
              </div>

              <div className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">SV</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Svensk</h3>
                <p className="text-slate-600">Standard Svenska</p>
                <p className="text-sm text-slate-500 mt-2">For skandinaviske markeder</p>
              </div>

              <div className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">EN</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Engelsk</h3>
                <p className="text-slate-600">Britisk og Amerikansk</p>
                <p className="text-sm text-slate-500 mt-2">For internasjonal distribusjon</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Prøv KiStudio Gratis</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Nye brukere kan prøve tjenesten gratis med alle modeller og språk inkludert
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <Card className="border-2 border-purple-200">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Gratis Prøveperiode</CardTitle>
                <CardDescription>Opplev profesjonell stemmekloning</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-6">
                  <div className="text-3xl font-bold">Gratis</div>
                  <div className="text-slate-600">5 Stemmegenereringer</div>
                </div>
                <ul className="space-y-3 text-left mb-6">
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                    <span>5 gratis stemmekloning sessioner</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                    <span>Tilgang til både HD og Turbo modeller</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                    <span>Alle språk og stemmer inkludert</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                    <span>FLAC, WAV, MP3 formater</span>
                  </li>
                </ul>
                <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                  Start Gratis Prøve
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ta Del i Fremtidens Stemmeteknologi</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Bli med KiStudio og opplev hvordan AI-stemmekloning revolusjonerer kreativ innholdsproduksjon
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
            <div className="bg-white/10 rounded-lg p-6">
              <h3 className="font-semibold mb-2">🇳🇴 Norsk</h3>
              <p className="text-sm opacity-90">Start din gratis prøveperiode og oppdag profesjonell stemmekloning</p>
            </div>
            <div className="bg-white/10 rounded-lg p-6">
              <h3 className="font-semibold mb-2">🇸🇪 Svenska</h3>
              <p className="text-sm opacity-90">Starta din kostnadsfria provperiod och upptäck professionell röstkloning</p>
            </div>
            <div className="bg-white/10 rounded-lg p-6">
              <h3 className="font-semibold mb-2">🇬🇧 English</h3>
              <p className="text-sm opacity-90">Start your free trial and discover professional voice cloning</p>
            </div>
          </div>

          <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
            <Sparkles className="h-5 w-5 mr-2" />
            Start Din Gratis Prøve Nå
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Mic className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-2xl font-bold">KiStudio</h3>
            </div>
            <p className="text-slate-400 mb-6 max-w-2xl mx-auto">
              Profesjonell AI-stemmekloning for kreative fagfolk. Basert på MiniMax Speech-02 teknologi
              for enestående kvalitet og realisme.
            </p>
            <div className="flex justify-center space-x-6 text-slate-400">
              <span>Powered by MiniMax Speech-02</span>
              <span>•</span>
              <span>Nordisk Språkstøtte</span>
              <span>•</span>
              <span>Profesjonell Kvalitet</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
