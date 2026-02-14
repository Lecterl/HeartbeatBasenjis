import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function Questionnaire() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Application Received",
        description: "Thank you for filling out the questionnaire. We will review it and get back to you shortly.",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <section className="py-24 bg-secondary/10">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Puppy Questionnaire
          </h1>
          <p className="text-lg max-w-2xl mx-auto text-muted-foreground">
            Welcome to the world of Basenjis. We ask that you fill out the following questions so that the right puppy and placement is made. 
            By answering these questions, it will give us a basic profile of you and your family.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="border-none shadow-lg">
            <CardHeader className="bg-primary text-primary-foreground rounded-t-xl p-8">
              <CardTitle className="text-2xl font-serif">Adoption Application</CardTitle>
              <CardDescription className="text-primary-foreground/90 text-md">
                All information provided is confidential and used solely for determining adoption suitability.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-10">
                
                {/* Personal Information */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold border-b pb-2">Personal Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input id="fullName" required placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" required placeholder="(555) 123-4567" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Full Address</Label>
                    <Textarea id="address" required placeholder="Street, City, State/Province, Zip/Postal Code" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="referredBy">Referred By</Label>
                    <Input id="referredBy" placeholder="How did you hear about us?" />
                  </div>
                </div>

                {/* Living Situation */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold border-b pb-2">Living Arrangement</h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="dwellingType">Type of dwelling you live in</Label>
                    <Input id="dwellingType" placeholder="House, Apartment, Condo, etc." />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="landlord">If renting, please give name and address of landlord</Label>
                    <Textarea id="landlord" placeholder="Leave blank if you own" />
                  </div>

                  <div className="space-y-4">
                    <Label>Do you have a fenced yard or suitable pen?</Label>
                    <RadioGroup defaultValue="no" className="flex gap-4">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id="fence-yes" />
                        <Label htmlFor="fence-yes">Yes</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="fence-no" />
                        <Label htmlFor="fence-no">No</Label>
                      </div>
                    </RadioGroup>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="flooring">What kind of floor surfaces do you have in your house?</Label>
                    <Input id="flooring" placeholder="Hardwood, Carpet, Tile, etc." />
                  </div>
                </div>

                {/* Pet History & Knowledge */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold border-b pb-2">Pet History & Knowledge</h3>

                  <div className="space-y-2">
                    <Label htmlFor="vetInfo">Name, address and phone number of your veterinarian</Label>
                    <Textarea id="vetInfo" placeholder="Clinic Name, Phone, Address" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="breedKnowledge">How did you hear about this breed?</Label>
                      <Input id="breedKnowledge" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="breedAcquaintance">How many Basenjis are you acquainted with?</Label>
                      <Input id="breedAcquaintance" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="activityExpectation">What do you expect the activity level of this breed to be?</Label>
                    <Input id="activityExpectation" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ownedBefore">Have you ever owned a dog before?</Label>
                    <Input id="ownedBefore" placeholder="Yes/No - Please elaborate" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastPet">How long did your last pet live? Circumstances of death?</Label>
                    <Textarea id="lastPet" />
                  </div>

                  <div className="space-y-4">
                    <Label>Have you ever...</Label>
                    <div className="grid gap-4 pl-4 border-l-2 border-muted">
                      <div className="space-y-2">
                        <Label htmlFor="givenAway">Given a pet away? (If yes, circumstances)</Label>
                        <Input id="givenAway" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="pound">Taken a pet to a pound or shelter?</Label>
                        <Input id="pound" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="returned">Returned a pet to the breeder? (If yes, circumstances)</Label>
                        <Input id="returned" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="otherAnimals">Do you have any other animals?</Label>
                    <Textarea id="otherAnimals" placeholder="Please list type, age, and gender" />
                  </div>
                </div>

                {/* Family & Lifestyle */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold border-b pb-2">Family & Lifestyle</h3>

                  <div className="space-y-2">
                    <Label htmlFor="children">Do you have any children? If yes, what are their ages?</Label>
                    <Input id="children" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="allergies">Does anyone in your household have allergies to animals?</Label>
                    <Input id="allergies" placeholder="If yes, please specify severity" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="caregiver">Who will be the primary care giver?</Label>
                    <Input id="caregiver" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="nightKept">Where will puppy be kept at night?</Label>
                      <Input id="nightKept" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dayKept">Where will puppy be kept during day?</Label>
                      <Input id="dayKept" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="aloneHours">Hours puppy will be left alone (average)?</Label>
                      <Input id="aloneHours" type="number" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="outsideHours">Hours per day puppy will be outside?</Label>
                      <Input id="outsideHours" type="number" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confinement">How will he be confined when outside?</Label>
                    <Input id="confinement" />
                  </div>
                </div>

                {/* Preferences & Goals */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold border-b pb-2">Preferences & Goals</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Gender Preference</Label>
                      <RadioGroup className="flex gap-4">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="male" id="male" />
                          <Label htmlFor="male">Male</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="female" id="female" />
                          <Label htmlFor="female">Female</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="either" id="either" />
                          <Label htmlFor="either">Either</Label>
                        </div>
                      </RadioGroup>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="age">At what age do you wish to get the puppy?</Label>
                      <Input id="age" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="olderDog" />
                      <Label htmlFor="olderDog">Have you considered an older dog?</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="rescue" />
                      <Label htmlFor="rescue">Have you considered a rescue/special needs dog?</Label>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="training">Will you be attending training classes?</Label>
                    <Input id="training" placeholder="If yes, at what age will you start?" />
                  </div>

                  <div className="space-y-4">
                    <Label>Interests (Check all that apply)</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="conformation" />
                        <Label htmlFor="conformation">Conformation Showing</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="obedience" />
                        <Label htmlFor="obedience">Obedience</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="agility" />
                        <Label htmlFor="agility">Agility</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="lureCoursing" />
                        <Label htmlFor="lureCoursing">Lure Coursing/Racing</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="breeding" />
                        <Label htmlFor="breeding">Breeding</Label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 border-t pt-4">
                    <div className="flex items-start space-x-2">
                      <Checkbox id="registration" required />
                      <Label htmlFor="registration" className="text-sm leading-relaxed">
                        I understand the difference between limited registration (non-breeding) and full registration (breeding rights).
                      </Label>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <Button type="submit" className="w-full py-6 text-lg font-bold" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting Application..." : "Submit Application"}
                  </Button>
                </div>

              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
