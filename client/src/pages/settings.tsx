import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Save, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Settings() {
  const { toast } = useToast();
  const [showApiKey, setShowApiKey] = useState(false);
  const [apiKey, setApiKey] = useState("sk-gemini-••••••••••••••••");

  const handleSave = (section: string) => {
    toast({
      title: "Settings saved",
      description: `Your ${section} settings have been updated successfully.`,
    });
    console.log(`Saving ${section} settings`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">
          Manage your profile, resume, and application preferences
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList>
          <TabsTrigger value="profile" data-testid="tab-profile">Profile</TabsTrigger>
          <TabsTrigger value="resume" data-testid="tab-resume">Resume</TabsTrigger>
          <TabsTrigger value="preferences" data-testid="tab-preferences">Preferences</TabsTrigger>
          <TabsTrigger value="api" data-testid="tab-api">API Keys</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>
                Update your personal details used in job applications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="first-name">First Name</Label>
                  <Input id="first-name" defaultValue="John" data-testid="input-first-name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last-name">Last Name</Label>
                  <Input id="last-name" defaultValue="Doe" data-testid="input-last-name" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="john.doe@example.com" data-testid="input-email" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" data-testid="input-phone" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" defaultValue="San Francisco, CA" data-testid="input-location" />
              </div>
              <Button onClick={() => handleSave("profile")} data-testid="button-save-profile">
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resume">
          <Card>
            <CardHeader>
              <CardTitle>Resume & Cover Letter</CardTitle>
              <CardDescription>
                Manage your resume and default cover letter template
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="resume-summary">Professional Summary</Label>
                <Textarea
                  id="resume-summary"
                  rows={4}
                  defaultValue="Experienced software engineer with 5+ years of expertise in full-stack development..."
                  data-testid="textarea-summary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="skills">Skills (comma-separated)</Label>
                <Input
                  id="skills"
                  defaultValue="React, Node.js, TypeScript, Python, AWS, Docker"
                  data-testid="input-skills"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cover-letter">Default Cover Letter Template</Label>
                <Textarea
                  id="cover-letter"
                  rows={6}
                  defaultValue="Dear Hiring Manager,&#10;&#10;I am writing to express my interest in the [Position] role at [Company]..."
                  data-testid="textarea-cover-letter"
                />
              </div>
              <Button onClick={() => handleSave("resume")} data-testid="button-save-resume">
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preferences">
          <Card>
            <CardHeader>
              <CardTitle>Application Preferences</CardTitle>
              <CardDescription>
                Set your job search criteria and application settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="target-roles">Target Roles (comma-separated)</Label>
                <Input
                  id="target-roles"
                  defaultValue="Software Engineer, Full Stack Developer, Frontend Developer"
                  data-testid="input-target-roles"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="locations">Preferred Locations (comma-separated)</Label>
                <Input
                  id="locations"
                  defaultValue="San Francisco, Remote, New York"
                  data-testid="input-locations"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="min-salary">Minimum Salary</Label>
                  <Input id="min-salary" type="number" defaultValue="100000" data-testid="input-min-salary" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="max-applications">Max Applications per Day</Label>
                  <Input id="max-applications" type="number" defaultValue="10" data-testid="input-max-applications" />
                </div>
              </div>
              <Button onClick={() => handleSave("preferences")} data-testid="button-save-preferences">
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api">
          <Card>
            <CardHeader>
              <CardTitle>API Configuration</CardTitle>
              <CardDescription>
                Manage your Gemini API key for AI-powered features
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="gemini-api-key">Gemini API Key</Label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Input
                      id="gemini-api-key"
                      type={showApiKey ? "text" : "password"}
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      className="font-mono"
                      data-testid="input-api-key"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-1 top-1/2 -translate-y-1/2"
                      onClick={() => setShowApiKey(!showApiKey)}
                      data-testid="button-toggle-api-key"
                    >
                      {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Your API key is encrypted and stored securely. It's used to generate personalized cover letters and application responses.
                </p>
              </div>
              <Button onClick={() => handleSave("API")} data-testid="button-save-api">
                <Save className="h-4 w-4 mr-2" />
                Save API Key
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
