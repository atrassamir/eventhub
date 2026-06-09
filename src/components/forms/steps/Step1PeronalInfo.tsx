import { UseFormReturn } from 'react-hook-form'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { FullRegistrationInput } from '@/lib/validations/registration'

interface Props {
  form: UseFormReturn<FullRegistrationInput>
  onNext: () => void
}

export default function Step1PersonalInfo({ form, onNext }: Props) {
  const { register, formState: { errors } } = form

  return (
    <div className="flex flex-col gap-4">
      <div className="mb-2">
        <h2 className="text-lg font-bold">اطلاعات شخصی</h2>
        <p className="text-sm text-gray-500">اطلاعات پایه خودت رو وارد کن</p>
      </div>

      <Input
        label="نام و نام خانوادگی"
        placeholder="علی محمدی"
        error={errors.fullName?.message}
        {...register('fullName')}
      />

      <Input
        label="ایمیل"
        type="email"
        placeholder="ali@example.com"
        error={errors.email?.message}
        {...register('email')}
      />

      <Input
        label="شماره موبایل"
        type="tel"
        placeholder="09123456789"
        error={errors.phone?.message}
        {...register('phone')}
      />

      <Input
        label="شهر"
        placeholder="تهران"
        error={errors.city?.message}
        {...register('city')}
      />

      <Button
        variant="primary"
        className="w-full mt-2"
        onClick={onNext}
      >
        مرحله بعد ←
      </Button>
    </div>
  )
}