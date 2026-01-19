import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Student } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ProfileCardProps = {
  student: Student;
};

export default function ProfileCard({ student }: ProfileCardProps) {
  const studentAvatarData = PlaceHolderImages.find(img => img.id === 'student-avatar');

  return (
    <Card className="md:col-span-1">
      <CardHeader>
        <CardTitle>Student Profile</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center gap-4">
        <Avatar className="h-20 w-20">
          <AvatarImage 
            src={student.avatarUrl} 
            alt={student.name} 
            data-ai-hint={studentAvatarData?.imageHint} 
          />
          <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="text-lg font-semibold">{student.name}</h3>
          <p className="text-sm text-muted-foreground">{student.major}</p>
          <p className="text-sm text-muted-foreground">Class of {student.graduationYear}</p>
        </div>
      </CardContent>
    </Card>
  );
}
