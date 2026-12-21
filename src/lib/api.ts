import { TCertificate } from '@type/Certificate';
import { TWorkExperience } from '@type/Company';
import { TEducation } from '@type/Eduction';
import { TProject } from '@type/Project';
import axios, { AxiosHeaders } from 'axios';
import localProjects from '../../public/json/projects.json';
import localWorkExperiences from '../../public/json/work-experiences.json';
import localEducations from '../../public/json/educations.json';
import localCertifications from '../../public/json/certifications.json';

const headers = new AxiosHeaders();
headers.set("X-Master-Key", process.env.JSONBIN_MASTER_KEY);
headers.set("X-Access-Key", process.env.JSONBIN_ACCESS_KEY);
headers.set("X-Bin-Meta", "false");

const BASE_URL = process.env.JSONBIN_BASE_URL;

async function readLocalJson<T>(fileName: string): Promise<T[]> {
  switch (fileName) {
    case 'projects.json':
      return localProjects as T[];
    case 'work-experiences.json':
      return localWorkExperiences as T[];
    case 'educations.json':
      return localEducations as T[];
    case 'certifications.json':
      return localCertifications as T[];
    default:
      return [];
  }
}

async function fetchJsonBinOrLocal<T>(
  binId: string | undefined,
  fileName: string,
): Promise<T[]> {
  if (!BASE_URL || !binId) {
    return readLocalJson<T>(fileName);
  }

  try {
    const { data } = await axios.get(`${BASE_URL}/${binId}`, { headers });
    return data && Array.isArray(data) ? data as T[] : readLocalJson<T>(fileName);
  } catch {
    return readLocalJson<T>(fileName);
  }
}

export async function getAllProjects(): Promise<TProject[]> {
  return fetchJsonBinOrLocal<TProject>(
    process.env.JSONBIN_ALL_PROJECTS_ID,
    'projects.json',
  );
}
export async function getWorkExperiences(): Promise<TWorkExperience[]> {
  return fetchJsonBinOrLocal<TWorkExperience>(
    process.env.JSONBIN_ALL_EXPERIENCES_ID,
    'work-experiences.json',
  );
}

export async function getEducations(): Promise<TEducation[]> {
  return fetchJsonBinOrLocal<TEducation>(
    process.env.JSONBIN_ALL_EDUCATIONS_ID,
    'educations.json',
  );
}

export async function getCertifications(): Promise<TCertificate[]> {
  return fetchJsonBinOrLocal<TCertificate>(
    process.env.JSONBIN_ALL_CERTS_ID,
    'certifications.json',
  );
}