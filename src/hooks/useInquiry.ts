import { useContext } from 'react';
import { InquiryContext } from '../context/inquiryStore';

export function useInquiry() {
  const ctx = useContext(InquiryContext);
  if (!ctx) {
    throw new Error('useInquiry must be used within an InquiryProvider');
  }
  return ctx;
}
