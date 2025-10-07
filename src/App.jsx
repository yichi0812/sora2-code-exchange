import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Search, Download, Star, Plus, Copy, Film, Palette, Settings, Lightbulb, FlaskConical } from 'lucide-react'
import './App.css'

// Sample data matching what we created in Wix
const categories = [
  { id: 1, name: "Video Prompts", icon: Film, description: "Text prompts for generating specific types of videos", count: 1 },
  { id: 2, name: "Style Techniques", icon: Palette, description: "Specific styling approaches and visual effects", count: 1 },
  { id: 3, name: "Workflow Templates", icon: Settings, description: "Complete production workflows and step-by-step processes", count: 1 },
  { id: 4, name: "Tips & Tricks", icon: Lightbulb, description: "Best practices and optimization techniques", count: 0 },
  { id: 5, name: "Experimental", icon: FlaskConical, description: "Cutting-edge and experimental approaches", count: 0 }
]

const sampleCodes = [
  {
    id: 1,
    title: "Cinematic Drone Shot Over Ocean",
    description: "A professional-quality prompt for creating stunning aerial footage over water",
    content: "A cinematic drone shot slowly ascending over a crystal-clear turquoise ocean at golden hour, revealing a small tropical island with white sand beaches and palm trees swaying gently in the breeze. The camera movement is smooth and steady, creating a sense of serenity and wonder. Shot in 4K with natural lighting and vibrant colors.",
    category: "Video Prompts",
    tags: ["drone", "ocean", "cinematic", "aerial", "tropical", "golden hour"],
    donor: "Alex Chen",
    downloads: 42,
    rating: 4.8,
    date: "2025-10-06"
  },
  {
    id: 2,
    title: "Vintage Film Grain Effect",
    description: "Technique for adding authentic vintage film grain and color grading to Sora 2 videos",
    content: "To achieve a vintage film look: Add \"film grain, 16mm film stock, warm color temperature, slightly desaturated colors, soft vignette\" to your prompt. For enhanced effect, include \"shot on Kodak film, analog warmth, subtle light leaks\". This creates an authentic retro aesthetic reminiscent of 1970s cinema.",
    category: "Style Techniques",
    tags: ["vintage", "film grain", "retro", "analog", "color grading", "cinematic"],
    donor: "Maria Rodriguez",
    downloads: 28,
    rating: 4.6,
    date: "2025-10-06"
  },
  {
    id: 3,
    title: "Product Demo Video Workflow",
    description: "Complete workflow for creating professional product demonstration videos",
    content: "**Step 1:** Start with clean, well-lit product shots\n**Step 2:** Use prompt: \"Professional product demonstration, clean white background, smooth 360-degree rotation, studio lighting, commercial quality\"\n**Step 3:** Add text overlay prompts: \"elegant typography, product features highlighted, minimal design\"\n**Step 4:** Combine multiple angles: close-ups, wide shots, detail shots\n**Step 5:** End with call-to-action frame\n\n**Pro tip:** Keep each segment under 10 seconds for better results",
    category: "Workflow Templates",
    tags: ["product demo", "commercial", "workflow", "professional", "marketing"],
    donor: "David Kim",
    downloads: 35,
    rating: 4.9,
    date: "2025-10-06"
  }
]

function App() {
  const [activeTab, setActiveTab] = useState("browse")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedCode, setSelectedCode] = useState(null)
  
  // Form state for donation
  const [donationForm, setDonationForm] = useState({
    title: "",
    description: "",
    content: "",
    category: "",
    tags: "",
    donorName: "",
    donorEmail: ""
  })

  const filteredCodes = sampleCodes.filter(code => {
    const matchesSearch = code.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         code.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         code.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === "all" || code.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleCopyCode = (content) => {
    navigator.clipboard.writeText(content)
    alert("Code copied to clipboard!")
  }

  const handleDonationSubmit = (e) => {
    e.preventDefault()
    alert("Thank you for your submission! Your code will be reviewed and published soon.")
    setDonationForm({
      title: "",
      description: "",
      content: "",
      category: "",
      tags: "",
      donorName: "",
      donorEmail: ""
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Film className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Sora 2 Code Exchange</h1>
                <p className="text-sm text-gray-600">Share & Discover AI Video Creation</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="text-sm">
                {sampleCodes.length} Codes Available
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="browse">Browse Codes</TabsTrigger>
            <TabsTrigger value="donate">Donate Code</TabsTrigger>
            <TabsTrigger value="categories">Categories</TabsTrigger>
          </TabsList>

          {/* Browse Codes Tab */}
          <TabsContent value="browse" className="space-y-6">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search codes, tags, or creators..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(cat => (
                    <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Code Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCodes.map(code => (
                <Card key={code.id} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedCode(code)}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <Badge variant="outline" className="mb-2">{code.category}</Badge>
                      <div className="flex items-center space-x-1 text-sm text-gray-500">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{code.rating}</span>
                      </div>
                    </div>
                    <CardTitle className="text-lg">{code.title}</CardTitle>
                    <CardDescription>{code.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {code.tags.slice(0, 3).map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                      ))}
                      {code.tags.length > 3 && (
                        <Badge variant="secondary" className="text-xs">+{code.tags.length - 3}</Badge>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>by {code.donor}</span>
                      <div className="flex items-center space-x-1">
                        <Download className="w-4 h-4" />
                        <span>{code.downloads}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Donate Code Tab */}
          <TabsContent value="donate" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plus className="w-5 h-5" />
                  <span>Share Your Sora 2 Code</span>
                </CardTitle>
                <CardDescription>
                  Help grow our community by sharing your best Sora 2 prompts, techniques, and workflows.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleDonationSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Code Title *</label>
                      <Input
                        required
                        placeholder="e.g., Cinematic Drone Shot Over Ocean"
                        value={donationForm.title}
                        onChange={(e) => setDonationForm({...donationForm, title: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Category *</label>
                      <Select value={donationForm.category} onValueChange={(value) => setDonationForm({...donationForm, category: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map(cat => (
                            <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Description *</label>
                    <Textarea
                      required
                      placeholder="Describe what this code does and when to use it..."
                      value={donationForm.description}
                      onChange={(e) => setDonationForm({...donationForm, description: e.target.value})}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Code Content *</label>
                    <Textarea
                      required
                      rows={6}
                      placeholder="Paste your prompt, technique, or workflow here..."
                      value={donationForm.content}
                      onChange={(e) => setDonationForm({...donationForm, content: e.target.value})}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Your Name *</label>
                      <Input
                        required
                        placeholder="How should we credit you?"
                        value={donationForm.donorName}
                        onChange={(e) => setDonationForm({...donationForm, donorName: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Your Email *</label>
                      <Input
                        required
                        type="email"
                        placeholder="We'll notify you when approved"
                        value={donationForm.donorEmail}
                        onChange={(e) => setDonationForm({...donationForm, donorEmail: e.target.value})}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Tags</label>
                    <Input
                      placeholder="Add tags separated by commas (e.g., cinematic, aerial, ocean)"
                      value={donationForm.tags}
                      onChange={(e) => setDonationForm({...donationForm, tags: e.target.value})}
                    />
                  </div>
                  
                  <Button type="submit" className="w-full">
                    Submit Code for Review
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Categories Tab */}
          <TabsContent value="categories" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map(category => {
                const IconComponent = category.icon
                return (
                  <Card key={category.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg flex items-center justify-center">
                          <IconComponent className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{category.name}</CardTitle>
                          <Badge variant="secondary" className="text-xs">{category.count} codes</Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{category.description}</CardDescription>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>
        </Tabs>

        {/* Code Detail Modal */}
        {selectedCode && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedCode(null)}>
            <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <Badge variant="outline" className="mb-2">{selectedCode.category}</Badge>
                    <CardTitle className="text-2xl">{selectedCode.title}</CardTitle>
                    <CardDescription className="text-lg mt-2">{selectedCode.description}</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setSelectedCode(null)}>
                    ✕
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">Code Content</h3>
                  <div className="bg-gray-50 p-4 rounded-lg relative">
                    <pre className="whitespace-pre-wrap text-sm">{selectedCode.content}</pre>
                    <Button
                      size="sm"
                      variant="outline"
                      className="absolute top-2 right-2"
                      onClick={() => handleCopyCode(selectedCode.content)}
                    >
                      <Copy className="w-4 h-4 mr-1" />
                      Copy
                    </Button>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {selectedCode.tags.map(tag => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                  ))}
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="text-sm text-gray-600">
                    <p>Contributed by <strong>{selectedCode.donor}</strong></p>
                    <p>{selectedCode.date}</p>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{selectedCode.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Download className="w-4 h-4" />
                      <span>{selectedCode.downloads} downloads</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
