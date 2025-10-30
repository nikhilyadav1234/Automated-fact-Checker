// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { Button } from './components/ui/button';
// import { Input } from './components/ui/input';
// import { Textarea } from './components/ui/textarea';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
// import { Badge } from './components/ui/badge';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
// import { Alert, AlertDescription } from './components/ui/alert';
// import { Progress } from './components/ui/progress';
// import { Separator } from './components/ui/separator';
// import { CheckCircle, XCircle, AlertTriangle, HelpCircle, Search, BarChart3, Clock, Shield } from 'lucide-react';
// import './App.css';

// const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
// const API = `${BACKEND_URL}/api`;

// const VerdictIcon = ({ verdict }) => {
//   switch (verdict) {
//     case 'TRUE': return <CheckCircle className="w-5 h-5 text-emerald-500" />;
//     case 'FALSE': return <XCircle className="w-5 h-5 text-red-500" />;
//     case 'PARTIALLY_TRUE': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
//     case 'UNVERIFIABLE': return <HelpCircle className="w-5 h-5 text-slate-500" />;
//     default: return <HelpCircle className="w-5 h-5 text-slate-500" />;
//   }
// };

// const VerdictBadge = ({ verdict }) => {
//   const variants = {
//     'TRUE': 'bg-emerald-100 text-emerald-800 border-emerald-200',
//     'FALSE': 'bg-red-100 text-red-800 border-red-200',
//     'PARTIALLY_TRUE': 'bg-amber-100 text-amber-800 border-amber-200',
//     'UNVERIFIABLE': 'bg-slate-100 text-slate-800 border-slate-200',
//     'ERROR': 'bg-red-100 text-red-800 border-red-200'
//   };
  
//   return (
//     <Badge className={`${variants[verdict] || variants['UNVERIFIABLE']} border`}>
//       {verdict.replace('_', ' ')}
//     </Badge>
//   );
// };

// const ConfidenceBadge = ({ level }) => {
//   const variants = {
//     'HIGH': 'bg-emerald-100 text-emerald-800',
//     'MEDIUM': 'bg-amber-100 text-amber-800',
//     'LOW': 'bg-red-100 text-red-800'
//   };
  
//   return (
//     <Badge className={variants[level] || variants['LOW']}>
//       {level} Confidence
//     </Badge>
//   );
// };

// function App() {
//   const [claim, setClaim] = useState('openai');
//   const [claimType, setClaimType] = useState('general');
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState(null);
//   const [error, setError] = useState('');
//   const [recentChecks, setRecentChecks] = useState([]);
//   const [stats, setStats] = useState(null);
//   const [batchClaims, setBatchClaims] = useState('');
//   const [batchResults, setBatchResults] = useState([]);
//   const [batchLoading, setBatchLoading] = useState(false);

//   useEffect(() => {
//     fetchRecentChecks();
//     fetchStats();
//   }, []);

//   const fetchRecentChecks = async () => {
//     try {
//       const response = await axios.get(`${API}/fact-checks?limit=10`);
//        // backend kabhi array bheje, kabhi { checks: [] } — handle both
//     const checks = Array.isArray(response.data) ? response.data : (response.data.checks || []);
//       setRecentChecks(response.data);
//     } catch (error) {
//       console.error('Error fetching recent checks:', error);
//     }
//   };

//   const fetchStats = async () => {
//     try {
//       const response = await axios.get(`${API}/stats`);
//       setStats(response.data || null);
//     } catch (error) {
//       console.error('Error fetching stats:', error);
//     }
//   };

//   const handleFactCheck = async () => {
//     if (!claim.trim()) {
//       setError('Please enter a claim to fact-check');
//       return;
//     }

//     setLoading(true);
//     setError('');
//     setResult(null);

//     try{
//       let response;

//       if (provider === 'offline') {
//         response = await axios.post(`${API}/fact-check-offline`, {
//           claim: claim.trim(),
//           k: 3
//         });
//       } else {
//         response = await axios.post(`${API}/fact-check`, {
//           claim: claim.trim(),
//           provider: provider
//         });
//       }
//     //  {
//     //   const response = await axios.post(`${API}/fact-check`, {
//     //     claim: claim.trim(),
//     //     claim_type: claimType,
//     //     provider: 'openai' // <= important
//     //   });
      
//       setResult(response.data);
//       setClaim('');
//       fetchRecentChecks();
//       fetchStats();
//     } catch (error) {
//  // make sure we set a string (not an object) so React doesn't try to render an object
//       const serverMsg = error.response
//         ? (typeof error.response.data === 'string' ? error.response.data : JSON.stringify(error.response.data))
//         : (error.message || 'Error fact-checking claim. Please try again.');
//       setError(serverMsg);      
//       console.error('Fact-check error:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleBatchFactCheck = async () => {
//     if (!batchClaims.trim()) {
//       setError('Please enter claims to fact-check (one per line)');
//       return;
//     }

//     setBatchLoading(true);
//     setError('');
//     setBatchResults([]);

//     try {
//       const claims = batchClaims.split('\n').filter(claim => claim.trim());
//       const response = await axios.post(`${API}/fact-check/batch`, {
//         claims,
//         claim_type: claimType,
//         provider: 'openai' // <= include provider here too
//       });
      
//       setBatchResults(response.data);
//       setBatchClaims('');
//       fetchRecentChecks();
//       fetchStats();
//     } catch (error) {
//       const serverMsg = error.response
//         ? (typeof error.response.data === 'string' ? error.response.data : JSON.stringify(error.response.data))
//         : (error.message || 'Error processing batch fact-check. Please try again.');
//       setError(serverMsg);
//       console.error('Batch fact-check error:', error);
//     } finally {
//       setBatchLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
//       {/* Header */}
//       <div className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-40">
//         <div className="max-w-7xl mx-auto px-4 py-6">
//           <div className="flex items-center gap-3">
//             <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
//               <Shield className="w-6 h-6 text-white" />
//             </div>
//             <div>
//               <h1 className="text-2xl font-bold text-slate-800">AI Fact Checker</h1>
//               <p className="text-slate-600">Automated fact-checking using advanced LLMs</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 py-8">
//         {/* Stats Dashboard */}
//         {stats && (
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//             <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
//               <CardContent className="p-6">
//                 <div className="flex items-center gap-3">
//                   <div className="p-2 bg-blue-100 rounded-lg">
//                     <BarChart3 className="w-5 h-5 text-blue-600" />
//                   </div>
//                   <div>
//                     <p className="text-sm text-slate-600">Total Checks</p>
//                     <p className="text-2xl font-bold text-slate-800">{stats.total_checks}</p>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>

//             <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
//               <CardContent className="p-6">
//                 <div className="flex items-center gap-3">
//                   <div className="p-2 bg-emerald-100 rounded-lg">
//                     <CheckCircle className="w-5 h-5 text-emerald-600" />
//                   </div>
//                   <div>
//                     <p className="text-sm text-slate-600">Avg Accuracy</p>
//                     <p className="text-2xl font-bold text-slate-800">
//                       {Math.round(stats.average_accuracy || 0)}%
//                     </p>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>

//             <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
//               <CardContent className="p-6">
//                 <div className="flex items-center gap-3">
//                   <div className="p-2 bg-purple-100 rounded-lg">
//                     <Clock className="w-5 h-5 text-purple-600" />
//                   </div>
//                   <div>
//                     <p className="text-sm text-slate-600">Most Common</p>
//                     <p className="text-lg font-semibold text-slate-800">
//                       {stats.verdict_distribution && Object.keys(stats.verdict_distribution).length > 0
//                         ? Object.entries(stats.verdict_distribution)
//                             .sort(([,a], [,b]) => b - a)[0][0]
//                             .replace('_', ' ')
//                         : 'N/A'
//                       }
//                     </p>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         )}

//         <Tabs defaultValue="single" className="space-y-6">
//           <TabsList className="grid w-full grid-cols-3 bg-white/70 backdrop-blur-sm">
//             <TabsTrigger value="single">Single Claim</TabsTrigger>
//             <TabsTrigger value="batch">Batch Processing</TabsTrigger>
//             <TabsTrigger value="history">History</TabsTrigger>
//           </TabsList>

//           {/* Single Claim Tab */}
//           <TabsContent value="single" className="space-y-6">
//             <Card className="bg-white/80 backdrop-blur-sm border-slate-200">
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2">
//                   <Search className="w-5 h-5" />
//                   Fact-Check a Claim
//                 </CardTitle>
//                 <CardDescription>
//                   Enter any claim to verify its accuracy using AI-powered fact-checking
//                 </CardDescription>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="space-y-2">
//                   <label className="text-sm font-medium text-slate-700">Claim Type</label>
//                   <select 
//                     value={claimType} 
//                     onChange={(e) => setClaimType(e.target.value)}
//                     className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//                   >
//                     <option value="general">General Facts</option>
//                     <option value="news">News & Current Events</option>
//                     <option value="statistical">Statistical Claims</option>
//                   </select>
//                 </div>

//  {/* 👉 Provider dropdown yahin paste karo */}
//                 <div className="space-y-2">
//                   <label className="text-sm font-medium text-slate-700">Provider</label>
//                   <select
//                     value={'openai'}
//                     onChange={(e) => 'openai'(e.target.value)}
//                     className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//                   >
//                     <option value="openai">OpenAI</option>
//                     <option value="anthropic">Anthropic (Claude)</option>
//                     <option value="gemini">Gemini (Google)</option>
//                   </select>
//                 </div>





//                 <div className="space-y-2">
//                   <label className="text-sm font-medium text-slate-700">Claim</label>
//                   <Textarea
//                     placeholder="Enter your claim here... (e.g., 'The Great Wall of China is visible from space')"
//                     value={claim}
//                     onChange={(e) => setClaim(e.target.value)}
//                     className="min-h-[100px] resize-none border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                   />
//                 </div>

//                 <Button 
//                   onClick={handleFactCheck} 
//                   disabled={loading || !claim.trim()}
//                   className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-medium py-3"
//                 >
//                   {loading ? 'Analyzing...' : 'Fact-Check Claim'}
//                 </Button>

//                 {error && (
//                   <AlertDescription className="text-red-800">
//                   {typeof error === "string" ? error : JSON.stringify(error)}
//                   </AlertDescription>
//                 )}
//               </CardContent>
//             </Card>

//             {/* Result Display */}
//             {result && (
//               <Card className="bg-white/80 backdrop-blur-sm border-slate-200">
//                 <CardHeader>
//                   <div className="flex items-start justify-between gap-4">
//                     <div className="flex-1">
//                       <CardTitle className="flex items-center gap-2 text-lg">
//                         <VerdictIcon verdict={result.verdict} />
//                         Fact-Check Result
//                       </CardTitle>
//                       <CardDescription className="mt-2 leading-relaxed">
//                         "{result.claim}"
//                       </CardDescription>
//                     </div>
//                     <div className="flex flex-col gap-2">
//                       <VerdictBadge verdict={result.verdict} />
//                       <ConfidenceBadge level={result.confidence_level} />
//                     </div>
//                   </div>
//                 </CardHeader>
//                 <CardContent className="space-y-6">
//                   {/* Accuracy Score */}
//                   <div className="space-y-2">
//                     <div className="flex justify-between items-center">
//                       <label className="text-sm font-medium text-slate-700">Accuracy Score</label>
//                       <span className="text-sm font-bold text-slate-800">{result.accuracy_score}%</span>
//                     </div>
//                     <Progress value={result.accuracy_score} className="h-2" />
//                   </div>

//                   <Separator />

//                   {/* Explanation */}
//                   <div className="space-y-2">
//                     <h4 className="font-semibold text-slate-800">Explanation</h4>
//                     <p className="text-slate-700 leading-relaxed">
//                       {typeof result.explanation === "string"
//                          ? result.explanation
//                          : JSON.stringify(result.explanation)}
//                   </p>
//                   </div>

//                   {/* Reasoning */}
//                   {result.reasoning && (
//                     <div className="space-y-2">
//                       <h4 className="font-semibold text-slate-800">Detailed Analysis</h4>
//                         {result.reasoning && (
//                           <div className="space-y-2">
//                             <h4 className="font-semibold text-slate-800">Detailed Analysis</h4>
//                             <p className="text-slate-700 leading-relaxed">
//                               {typeof result.reasoning === "string"
//                                 ? result.reasoning
//                                 : JSON.stringify(result.reasoning)}
//                             </p>
//                           </div>
//                         )}
//                     </div>
//                   )}

//                   {/* Sources */}
//                   {result.sources && result.sources.length > 0 && (
//                     <div className="space-y-3">
//                       <h4 className="font-semibold text-slate-800">Sources</h4>
//                       <div className="space-y-3">
//                         {result.sources.map((source, index) => (
//                           <div key={index} className="p-3 bg-slate-50 rounded-lg border border-slate-200">
//                             <div className="flex justify-between items-start gap-2 mb-2">
//                               <h5 className="font-medium text-slate-800 text-sm">{source.title}</h5>
//                               <Badge variant="outline" className="text-xs">
//                                 {Math.round(source.relevance_score * 100)}% relevant
//                               </Badge>
//                             </div>
//                             <p className="text-xs text-slate-600 mb-2">{source.snippet}</p>
//                             <a 
//                               href={source.url} 
//                               target="_blank" 
//                               rel="noopener noreferrer"
//                               className="text-xs text-blue-600 hover:underline"
//                             >
//                               {source.url}
//                             </a>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )}
//                 </CardContent>
//               </Card>
//             )}
//           </TabsContent>

//           {/* Batch Processing Tab */}
//           <TabsContent value="batch" className="space-y-6">
//             <Card className="bg-white/80 backdrop-blur-sm border-slate-200">
//               <CardHeader>
//                 <CardTitle>Batch Fact-Checking</CardTitle>
//                 <CardDescription>
//                   Process multiple claims at once (one claim per line)
//                 </CardDescription>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="space-y-2">
//                   <label className="text-sm font-medium text-slate-700">Claims (one per line)</label>
//                   <Textarea
//                     placeholder="Enter multiple claims, one per line..."
//                     value={batchClaims}
//                     onChange={(e) => setBatchClaims(e.target.value)}
//                     className="min-h-[150px] resize-none border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                   />
//                 </div>

//                 <Button 
//                   onClick={handleBatchFactCheck} 
//                   disabled={batchLoading || !batchClaims.trim()}
//                   className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-medium py-3"
//                 >
//                   {batchLoading ? 'Processing...' : 'Process Batch'}
//                 </Button>
//               </CardContent>
//             </Card>

//             {/* Batch Results */}
//             {batchResults.length > 0 && (
//               <div className="space-y-4">
//                 <h3 className="text-lg font-semibold text-slate-800">Batch Results</h3>
//                 {batchResults.map((result, index) => (
//                   <Card key={index} className="bg-white/80 backdrop-blur-sm border-slate-200">
//                     <CardContent className="p-4">
//                       <div className="flex items-start justify-between gap-4 mb-3">
//                         <p className="text-sm text-slate-700 flex-1">"{result.claim}"</p>
//                         <div className="flex gap-2">
//                           <VerdictBadge verdict={result.verdict} />
//                           <Badge variant="outline">{result.accuracy_score}%</Badge>
//                         </div>
//                       </div>
//                       <p className="text-xs text-slate-600">{result.explanation}</p>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             )}
//           </TabsContent>

//           {/* History Tab */}
//           <TabsContent value="history" className="space-y-6">
//             <Card className="bg-white/80 backdrop-blur-sm border-slate-200">
//               <CardHeader>
//                 <CardTitle>Recent Fact-Checks</CardTitle>
//                 <CardDescription>
//                   Your latest fact-checking results
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 {recentChecks.length === 0 ? (
//                   <p className="text-slate-500 text-center py-8">No fact-checks yet. Start by checking a claim!</p>
//                 ) : (
//                   <div className="space-y-4">
//                     {recentChecks.map((check, index) => (
//                       <div key={index} className="p-4 border border-slate-200 rounded-lg bg-slate-50/50">
//                         <div className="flex items-start justify-between gap-4 mb-2">
//                           <p className="text-sm text-slate-700 flex-1">"{check.claim}"</p>
//                           <div className="flex gap-2">
//                             <VerdictBadge verdict={check.verdict} />
//                             <Badge variant="outline">{check.accuracy_score}%</Badge>
//                           </div>
//                         </div>
//                         <p className="text-xs text-slate-600 mb-2">{check.explanation}</p>
//                         <p className="text-xs text-slate-400">
//                           {new Date(check.created_at).toLocaleDateString()} at {new Date(check.created_at).toLocaleTimeString()}
//                         </p>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           </TabsContent>
//         </Tabs>
//       </div>
//     </div>
//   );
// }

// export default App;











import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Alert, AlertDescription } from './components/ui/alert';
import { Progress } from './components/ui/progress';
import { Separator } from './components/ui/separator';
import { CheckCircle, XCircle, AlertTriangle, HelpCircle, Search, BarChart3, Clock, Shield } from 'lucide-react';
import './App.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const VerdictIcon = ({ verdict }) => {
  switch (verdict) {
    case 'TRUE': return <CheckCircle className="w-5 h-5 text-emerald-500" />;
    case 'FALSE': return <XCircle className="w-5 h-5 text-red-500" />;
    case 'PARTIALLY_TRUE': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
    case 'UNVERIFIABLE': return <HelpCircle className="w-5 h-5 text-slate-500" />;
    default: return <HelpCircle className="w-5 h-5 text-slate-500" />;
  }
};

const VerdictBadge = ({ verdict }) => {
  const variants = {
    'TRUE': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'FALSE': 'bg-red-100 text-red-800 border-red-200',
    'PARTIALLY_TRUE': 'bg-amber-100 text-amber-800 border-amber-200',
    'UNVERIFIABLE': 'bg-slate-100 text-slate-800 border-slate-200',
    'ERROR': 'bg-red-100 text-red-800 border-red-200'
  };
  
  return (
    <Badge className={`${variants[verdict] || variants['UNVERIFIABLE']} border`}>
      {verdict.replace('_', ' ')}
    </Badge>
  );
};

const ConfidenceBadge = ({ level }) => {
  const variants = {
    'HIGH': 'bg-emerald-100 text-emerald-800',
    'MEDIUM': 'bg-amber-100 text-amber-800',
    'LOW': 'bg-red-100 text-red-800'
  };
  
  return (
    <Badge className={variants[level] || variants['LOW']}>
      {level} Confidence
    </Badge>
  );
};

function App() {
  const [claim, setClaim] = useState('');
  const [provider, setProvider] = useState('openai'); // default online provider
  const [claimType, setClaimType] = useState('general');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [recentChecks, setRecentChecks] = useState([]);
  const [stats, setStats] = useState(null);
  const [batchClaims, setBatchClaims] = useState('');
  const [batchResults, setBatchResults] = useState([]);
  const [batchLoading, setBatchLoading] = useState(false);

  useEffect(() => {
    fetchRecentChecks();
    fetchStats();
  }, []);

  // const fetchRecentChecks = async () => {
  //   try {
  //     const response = await axios.get(`${API}/fact-checks?limit=10`);
  //     const checks = Array.isArray(response.data) ? response.data : (response.data.checks || []);
  //     setRecentChecks(checks);
  //   } catch (error) {
  //     console.error('Error fetching recent checks:', error);
  //   }
  // };

  const fetchRecentChecks = async () => {
  try {
    const response = await axios.get(`${API}/get_history`);
    setRecentChecks(response.data || []);
  } catch (error) {
    console.error('Error fetching history:', error);
  }
};


  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API}/stats`);
      setStats(response.data || null);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleFactCheck = async () => {
    if (!claim.trim()) {
      setError('Please enter a claim to fact-check');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      let response;

      if (provider === 'offline') {
        response = await axios.post(`${API}/fact-check-offline`, {
          claim: claim.trim(),
          k: 3
        });
      } else {
        response = await axios.post(`${API}/fact-check`, {
          claim: claim.trim(),
          provider: provider
        });
      }

      setResult(response.data);
      // ✅ Save result to history
try {
  await axios.post(`${API}/save_history`, {
    claim: response.data.claim,
    verdict: response.data.verdict,
    confidence_level: response.data.confidence_level,
    accuracy_score: response.data.accuracy_score,
    explanation: response.data.explanation,
  });
} catch (saveError) {
  console.error("Error saving history:", saveError);
}

      setClaim('');
      fetchRecentChecks();
      fetchStats();
    } catch (error) {
      const serverMsg = error.response
        ? (typeof error.response.data === 'string' ? error.response.data : JSON.stringify(error.response.data))
        : (error.message || 'Error fact-checking claim. Please try again.');
      setError(serverMsg);      
      console.error('Fact-check error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBatchFactCheck = async () => {
    if (!batchClaims.trim()) {
      setError('Please enter claims to fact-check (one per line)');
      return;
    }

    setBatchLoading(true);
    setError('');
    setBatchResults([]);

    try {
      const claims = batchClaims.split('\n').filter(c => c.trim());
      const response = await axios.post(provider === 'offline'
        ? `${API}/fact-check-offline/batch`
        : `${API}/fact-check/batch`, 
        { claims, provider }
      );

      setBatchResults(response.data);
      // ✅ Save each batch result to history
try {
  for (const item of response.data) {
    await axios.post(`${API}/save_history`, item);
  }
} catch (saveError) {
  console.error("Error saving batch history:", saveError);
}

      setBatchClaims('');
      fetchRecentChecks();
      fetchStats();
    } catch (error) {
      const serverMsg = error.response
        ? (typeof error.response.data === 'string' ? error.response.data : JSON.stringify(error.response.data))
        : (error.message || 'Error processing batch fact-check. Please try again.');
      setError(serverMsg);
      console.error('Batch fact-check error:', error);
    } finally {
      setBatchLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">AI Fact Checker</h1>
            <p className="text-slate-600">Automated fact-checking using advanced LLMs & offline corpus</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tabs */}
        <Tabs defaultValue="single" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/70 backdrop-blur-sm">
            <TabsTrigger value="single">Single Claim</TabsTrigger>
            <TabsTrigger value="batch">Batch Processing</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Single Claim */}
          <TabsContent value="single" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="w-5 h-5" />
                  Fact-Check a Claim
                </CardTitle>
                <CardDescription>
                  Enter any claim to verify its accuracy
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Claim Type</label>
                  <select 
                    value={claimType} 
                    onChange={(e) => setClaimType(e.target.value)}
                    className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  >
                    <option value="general">General Facts</option>
                    <option value="news">News & Current Events</option>
                    <option value="statistical">Statistical Claims</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Provider</label>
                  <select
                    value={provider}
                    onChange={(e) => setProvider(e.target.value)}
                    className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  >
                    <option value="openai">OpenAI</option>
                    <option value="anthropic">Anthropic (Claude)</option>
                    <option value="gemini">Gemini (Google)</option>
                    <option value="offline">Offline (Corpus)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Claim</label>
                  <Textarea
                    placeholder="Enter your claim here..."
                    value={claim}
                    onChange={(e) => setClaim(e.target.value)}
                    className="min-h-[100px] resize-none border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <Button 
                  onClick={handleFactCheck} 
                  disabled={loading || !claim.trim()}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-medium py-3"
                >
                  {loading ? 'Analyzing...' : 'Fact-Check Claim'}
                </Button>

                {error && (
                  <AlertDescription className="text-red-800">
                    {typeof error === "string" ? error : JSON.stringify(error)}
                  </AlertDescription>
                )}
              </CardContent>
            </Card>

            {/* Result */}
            {result && (
              <Card className="bg-white/80 backdrop-blur-sm border-slate-200">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <VerdictIcon verdict={result.verdict} />
                        Fact-Check Result
                      </CardTitle>
                      <CardDescription className="mt-2 leading-relaxed">
                        "{result.claim}"
                      </CardDescription>
                    </div>
                    <div className="flex flex-col gap-2">
                      <VerdictBadge verdict={result.verdict} />
                      <ConfidenceBadge level={result.confidence_level} />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-medium text-slate-700">Accuracy Score</label>
                      <span className="text-sm font-bold text-slate-800">{result.accuracy_score}%</span>
                    </div>
                    <Progress value={result.accuracy_score} className="h-2" />
                  </div>

                  <Separator />

                    <div className="space-y-2">
                <h4 className="font-semibold text-slate-800">Explanation</h4>
                {Array.isArray(result.explanation) ? (
                  <ul className="list-disc pl-6 text-slate-700 leading-relaxed">
                    {result.explanation.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-slate-700 leading-relaxed">
                    {result.explanation}
                  </p>
                )}
              </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Batch Tab */}
          <TabsContent value="batch" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border-slate-200">
              <CardHeader>
                <CardTitle>Batch Fact-Checking</CardTitle>
                <CardDescription>
                  Process multiple claims at once (one per line)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Enter multiple claims, one per line..."
                  value={batchClaims}
                  onChange={(e) => setBatchClaims(e.target.value)}
                  className="min-h-[150px] resize-none border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <Button 
                  onClick={handleBatchFactCheck} 
                  disabled={batchLoading || !batchClaims.trim()}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-medium py-3"
                >
                  {batchLoading ? 'Processing...' : 'Process Batch'}
                </Button>
              </CardContent>
              {batchResults.length > 0 && (
                <div className="space-y-4 mt-4">
                  <h3 className="text-lg font-semibold text-slate-800">Batch Results</h3>
                  {batchResults.map((res, idx) => (
                    <Card key={idx} className="bg-white/80 backdrop-blur-sm border-slate-200">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <p className="text-sm text-slate-700 flex-1">"{res.claim}"</p>
                          <div className="flex gap-2">
                            <VerdictBadge verdict={res.verdict} />
                            <Badge variant="outline">{res.accuracy_score}%</Badge>
                          </div>
                        </div>
                        <p className="text-xs text-slate-600">{res.explanation}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border-slate-200">
              <CardHeader>
                <CardTitle>Recent Fact-Checks</CardTitle>
                <CardDescription>
                  Your latest fact-checking results
                </CardDescription>
              </CardHeader>
              <CardContent>
                {recentChecks.length === 0 ? (
                  <p className="text-slate-500 text-center py-8">No fact-checks yet. Start by checking a claim!</p>
                ) : (
                  <div className="space-y-4">
                    {recentChecks.map((check, idx) => (
                      <div key={idx} className="p-4 border border-slate-200 rounded-lg bg-slate-50/50">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <p className="text-sm text-slate-700 flex-1">"{check.claim}"</p>
                          <div className="flex gap-2">
                            <VerdictBadge verdict={check.verdict} />
                            <Badge variant="outline">{check.accuracy_score}%</Badge>
                          </div>
                        </div>
                        <p className="text-xs text-slate-600 mb-2">{check.explanation}</p>
                        <p className="text-xs text-slate-400">
                          {new Date(check.created_at).toLocaleDateString()} at {new Date(check.created_at).toLocaleTimeString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default App;
















// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { Button } from './components/ui/button';
// import { Input } from './components/ui/input';
// import { Textarea } from './components/ui/textarea';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
// import { Badge } from './components/ui/badge';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
// import { Alert, AlertDescription } from './components/ui/alert';
// import { Progress } from './components/ui/progress';
// import { Separator } from './components/ui/separator';
// import { CheckCircle, XCircle, AlertTriangle, HelpCircle, Search, BarChart3, Clock, Shield } from 'lucide-react';
// import './App.css';

// const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
// const API = `${BACKEND_URL}/api`;

// const VerdictIcon = ({ verdict }) => {
//   switch (verdict) {
//     case 'TRUE': return <CheckCircle className="w-5 h-5 text-emerald-500" />;
//     case 'FALSE': return <XCircle className="w-5 h-5 text-red-500" />;
//     case 'PARTIALLY_TRUE': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
//     case 'UNVERIFIABLE': return <HelpCircle className="w-5 h-5 text-slate-500" />;
//     default: return <HelpCircle className="w-5 h-5 text-slate-500" />;
//   }
// };

// const VerdictBadge = ({ verdict }) => {
//   const variants = {
//     'TRUE': 'bg-emerald-100 text-emerald-800 border-emerald-200',
//     'FALSE': 'bg-red-100 text-red-800 border-red-200',
//     'PARTIALLY_TRUE': 'bg-amber-100 text-amber-800 border-amber-200',
//     'UNVERIFIABLE': 'bg-slate-100 text-slate-800 border-slate-200',
//     'ERROR': 'bg-red-100 text-red-800 border-red-200'
//   };
  
//   return (
//     <Badge className={`${variants[verdict] || variants['UNVERIFIABLE']} border`}>
//       {verdict.replace('_', ' ')}
//     </Badge>
//   );
// };

// const ConfidenceBadge = ({ level }) => {
//   const variants = {
//     'HIGH': 'bg-emerald-100 text-emerald-800',
//     'MEDIUM': 'bg-amber-100 text-amber-800',
//     'LOW': 'bg-red-100 text-red-800'
//   };
  
//   return (
//     <Badge className={variants[level] || variants['LOW']}>
//       {level} Confidence
//     </Badge>
//   );
// };

// function App() {
//   const [claim, setClaim] = useState('');
//   const [provider, setProvider] = useState('openai'); // default online provider
//   const [claimType, setClaimType] = useState('general');
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState(null);
//   const [error, setError] = useState('');
//   const [recentChecks, setRecentChecks] = useState([]);
//   const [stats, setStats] = useState(null);
//   const [batchClaims, setBatchClaims] = useState('');
//   const [batchResults, setBatchResults] = useState([]);
//   const [batchLoading, setBatchLoading] = useState(false);

//   useEffect(() => {
//     fetchRecentChecks();
//     fetchStats();
//   }, []);

//   const fetchRecentChecks = async () => {
//     try {
//       const response = await axios.get(`${API}/fact-checks?limit=10`);
//       const checks = Array.isArray(response.data) ? response.data : (response.data.checks || []);
//       setRecentChecks(checks);
//     } catch (error) {
//       console.error('Error fetching recent checks:', error);
//     }
//   };

//   const fetchStats = async () => {
//     try {
//       const response = await axios.get(`${API}/stats`);
//       setStats(response.data || null);
//     } catch (error) {
//       console.error('Error fetching stats:', error);
//     }
//   };

//   const handleFactCheck = async () => {
//     if (!claim.trim()) {
//       setError('Please enter a claim to fact-check');
//       return;
//     }

//     setLoading(true);
//     setError('');
//     setResult(null);

//     try {
//       let response;

//       if (provider === 'offline') {
//         response = await axios.post(`${API}/fact-check-offline`, {
//           claim: claim.trim(),
//           k: 3
//         });
//       } else {
//         response = await axios.post(`${API}/fact-check`, {
//           claim: claim.trim(),
//           provider: 'gpt4all'
//         });
//       }

//       setResult(response.data);
//       setClaim('');
//       fetchRecentChecks();
//       fetchStats();
//     } catch (error) {
//       const serverMsg = error.response
//         ? (typeof error.response.data === 'string' ? error.response.data : JSON.stringify(error.response.data))
//         : (error.message || 'Error fact-checking claim. Please try again.');
//       setError(serverMsg);      
//       console.error('Fact-check error:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleBatchFactCheck = async () => {
//     if (!batchClaims.trim()) {
//       setError('Please enter claims to fact-check (one per line)');
//       return;
//     }

//     setBatchLoading(true);
//     setError('');
//     setBatchResults([]);

//     try {
//       const claims = batchClaims.split('\n').filter(c => c.trim());
//       const response = await axios.post(provider === 'offline'
//         ? `${API}/fact-check-offline/batch`
//         : `${API}/fact-check/batch`, 
//         { claims, provider }
//       );

//       setBatchResults(response.data);
//       setBatchClaims('');
//       fetchRecentChecks();
//       fetchStats();
//     } catch (error) {
//       const serverMsg = error.response
//         ? (typeof error.response.data === 'string' ? error.response.data : JSON.stringify(error.response.data))
//         : (error.message || 'Error processing batch fact-check. Please try again.');
//       setError(serverMsg);
//       console.error('Batch fact-check error:', error);
//     } finally {
//       setBatchLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
//       {/* Header */}
//       <div className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-40">
//         <div className="max-w-7xl mx-auto px-4 py-6 flex items-center gap-3">
//           <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
//             <Shield className="w-6 h-6 text-white" />
//           </div>
//           <div>
//             <h1 className="text-2xl font-bold text-slate-800">AI Fact Checker</h1>
//             <p className="text-slate-600">Automated fact-checking using advanced LLMs & offline corpus</p>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 py-8">
//         {/* Tabs */}
//         <Tabs defaultValue="single" className="space-y-6">
//           <TabsList className="grid w-full grid-cols-3 bg-white/70 backdrop-blur-sm">
//             <TabsTrigger value="single">Single Claim</TabsTrigger>
//             <TabsTrigger value="batch">Batch Processing</TabsTrigger>
//             <TabsTrigger value="history">History</TabsTrigger>
//           </TabsList>

//           {/* Single Claim */}
//           <TabsContent value="single" className="space-y-6">
//             <Card className="bg-white/80 backdrop-blur-sm border-slate-200">
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2">
//                   <Search className="w-5 h-5" />
//                   Fact-Check a Claim
//                 </CardTitle>
//                 <CardDescription>
//                   Enter any claim to verify its accuracy
//                 </CardDescription>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="space-y-2">
//                   <label className="text-sm font-medium text-slate-700">Claim Type</label>
//                   <select 
//                     value={claimType} 
//                     onChange={(e) => setClaimType(e.target.value)}
//                     className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//                   >
//                     <option value="general">General Facts</option>
//                     <option value="news">News & Current Events</option>
//                     <option value="statistical">Statistical Claims</option>
//                   </select>
//                 </div>

//                 <div className="space-y-2">
//                   <label className="text-sm font-medium text-slate-700">Provider</label>
//                   <select
//                     value={provider}
//                     onChange={(e) => setProvider(e.target.value)}
//                     className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//                   >
//                     <option value="openai">OpenAI</option>
//                     <option value="anthropic">Anthropic (Claude)</option>
//                     <option value="gemini">Gemini (Google)</option>
//                     <option value="offline">Offline (Corpus)</option>
//                   </select>
//                 </div>

//                 <div className="space-y-2">
//                   <label className="text-sm font-medium text-slate-700">Claim</label>
//                   <Textarea
//                     placeholder="Enter your claim here..."
//                     value={claim}
//                     onChange={(e) => setClaim(e.target.value)}
//                     className="min-h-[100px] resize-none border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                   />
//                 </div>

//                 <Button 
//                   onClick={handleFactCheck} 
//                   disabled={loading || !claim.trim()}
//                   className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-medium py-3"
//                 >
//                   {loading ? 'Analyzing...' : 'Fact-Check Claim'}
//                 </Button>

//                 {error && (
//                   <AlertDescription className="text-red-800">
//                     {typeof error === "string" ? error : JSON.stringify(error)}
//                   </AlertDescription>
//                 )}
//               </CardContent>
//             </Card>

//             {/* Result */}
//             {result && (
//               <Card className="bg-white/80 backdrop-blur-sm border-slate-200">
//                 <CardHeader>
//                   <div className="flex items-start justify-between gap-4">
//                     <div className="flex-1">
//                       <CardTitle className="flex items-center gap-2 text-lg">
//                         <VerdictIcon verdict={result.verdict} />
//                         Fact-Check Result
//                       </CardTitle>
//                       <CardDescription className="mt-2 leading-relaxed">
//                         "{result.claim}"
//                       </CardDescription>
//                     </div>
//                     <div className="flex flex-col gap-2">
//                       <VerdictBadge verdict={result.verdict} />
//                       <ConfidenceBadge level={result.confidence_level} />
//                     </div>
//                   </div>
//                 </CardHeader>
//                 <CardContent className="space-y-6">
//                   <div className="space-y-2">
//                     <div className="flex justify-between items-center">
//                       <label className="text-sm font-medium text-slate-700">Accuracy Score</label>
//                       <span className="text-sm font-bold text-slate-800">{result.accuracy_score}%</span>
//                     </div>
//                     <Progress value={result.accuracy_score} className="h-2" />
//                   </div>

//                   <Separator />

//                     <div className="space-y-2">
//                 <h4 className="font-semibold text-slate-800">Explanation</h4>
//                 {Array.isArray(result.explanation) ? (
//                   <ul className="list-disc pl-6 text-slate-700 leading-relaxed">
//                     {result.explanation.map((item, i) => (
//                       <li key={i}>{item}</li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <p className="text-slate-700 leading-relaxed">
//                     {result.explanation}
//                   </p>
//                 )}
//               </div>
//                 </CardContent>
//               </Card>
//             )}
//           </TabsContent>

//           {/* Batch Tab */}
//           <TabsContent value="batch" className="space-y-6">
//             <Card className="bg-white/80 backdrop-blur-sm border-slate-200">
//               <CardHeader>
//                 <CardTitle>Batch Fact-Checking</CardTitle>
//                 <CardDescription>
//                   Process multiple claims at once (one per line)
//                 </CardDescription>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <Textarea
//                   placeholder="Enter multiple claims, one per line..."
//                   value={batchClaims}
//                   onChange={(e) => setBatchClaims(e.target.value)}
//                   className="min-h-[150px] resize-none border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 />
//                 <Button 
//                   onClick={handleBatchFactCheck} 
//                   disabled={batchLoading || !batchClaims.trim()}
//                   className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-medium py-3"
//                 >
//                   {batchLoading ? 'Processing...' : 'Process Batch'}
//                 </Button>
//               </CardContent>
//               {batchResults.length > 0 && (
//                 <div className="space-y-4 mt-4">
//                   <h3 className="text-lg font-semibold text-slate-800">Batch Results</h3>
//                   {batchResults.map((res, idx) => (
//                     <Card key={idx} className="bg-white/80 backdrop-blur-sm border-slate-200">
//                       <CardContent className="p-4">
//                         <div className="flex items-start justify-between gap-4 mb-3">
//                           <p className="text-sm text-slate-700 flex-1">"{res.claim}"</p>
//                           <div className="flex gap-2">
//                             <VerdictBadge verdict={res.verdict} />
//                             <Badge variant="outline">{res.accuracy_score}%</Badge>
//                           </div>
//                         </div>
//                         <p className="text-xs text-slate-600">{res.explanation}</p>
//                       </CardContent>
//                     </Card>
//                   ))}
//                 </div>
//               )}
//             </Card>
//           </TabsContent>

//           {/* History Tab */}
//           <TabsContent value="history" className="space-y-6">
//             <Card className="bg-white/80 backdrop-blur-sm border-slate-200">
//               <CardHeader>
//                 <CardTitle>Recent Fact-Checks</CardTitle>
//                 <CardDescription>
//                   Your latest fact-checking results
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 {recentChecks.length === 0 ? (
//                   <p className="text-slate-500 text-center py-8">No fact-checks yet. Start by checking a claim!</p>
//                 ) : (
//                   <div className="space-y-4">
//                     {recentChecks.map((check, idx) => (
//                       <div key={idx} className="p-4 border border-slate-200 rounded-lg bg-slate-50/50">
//                         <div className="flex items-start justify-between gap-4 mb-2">
//                           <p className="text-sm text-slate-700 flex-1">"{check.claim}"</p>
//                           <div className="flex gap-2">
//                             <VerdictBadge verdict={check.verdict} />
//                             <Badge variant="outline">{check.accuracy_score}%</Badge>
//                           </div>
//                         </div>
//                         <p className="text-xs text-slate-600 mb-2">{check.explanation}</p>
//                         <p className="text-xs text-slate-400">
//                           {new Date(check.created_at).toLocaleDateString()} at {new Date(check.created_at).toLocaleTimeString()}
//                         </p>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           </TabsContent>
//         </Tabs>
//       </div>
//     </div>
//   );
// }

// export default App;
