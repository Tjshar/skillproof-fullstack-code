import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export const InviteCandidateModal = ({ isOpen, onClose, student, onInvite }) => {
  const [role, setRole] = useState('');
  const [questions, setQuestions] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Split questions by newline, filter empty lines, and trim whitespace
      const customQuestions = questions
        .split('\n')
        .map((q) => q.trim())
        .filter((q) => q.length > 0);

      await onInvite(student.id, role, customQuestions);
      onClose();
      // Reset form
      setRole('');
      setQuestions('');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Invite {student?.name} to Interview</DialogTitle>
          <DialogDescription>
            Specify the role you are hiring for. Optionally, provide custom questions (one per line).
            If you leave questions blank, our AI will generate them for you.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="target-role">Target Role <span className="text-red-500">*</span></Label>
            <Input 
              id="target-role" 
              placeholder="e.g. Senior Frontend Developer" 
              required 
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="custom-questions">Custom Questions (Optional)</Label>
            <Textarea 
              id="custom-questions" 
              placeholder="Enter one question per line...&#10;1. How does React handle state updates?&#10;2. Explain closures in JS." 
              className="min-h-[120px]"
              value={questions}
              onChange={(e) => setQuestions(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading || !role.trim()}>
            {loading ? 'Sending Invite...' : 'Send Interview Invite'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
