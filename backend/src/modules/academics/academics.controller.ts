import {
  Controller, Get, Post, Patch, Delete,
  Param, Body, Query, Req, HttpCode, HttpStatus, UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import type { Admin } from '@prisma/client';

import { AcademicsService }                                     from './academics.service';
import { CreateProgramDto, UpdateProgramDto }                   from './dto/program.dto';
import { CreateCourseDto, UpdateCourseDto }                     from './dto/course.dto';
import { CreateAcademicResourceDto, UpdateAcademicResourceDto } from './dto/academic-resource.dto';
import { CreateLaboratoryDto, UpdateLaboratoryDto }             from './dto/laboratory.dto';
import { Public }                from '../../common/decorators/public.decorator';
import { Roles }                 from '../../common/decorators/roles.decorator';
import { RolesGuard }            from '../../common/guards/roles.guard';
import { CurrentUser }           from '../../common/decorators/current-user.decorator';
import { ActivityLoggerService } from '../../common/services/activity-logger.service';

function ip(req: Request) {
  return String(req.headers['x-forwarded-for'] ?? req.socket?.remoteAddress ?? '');
}

// ─────────────────────────────────────────────────────────────────────────────
//  PROGRAMS
// ─────────────────────────────────────────────────────────────────────────────
@ApiTags('Academics — Programs')
@Controller('academics/programs')
export class ProgramsController {
  constructor(
    private readonly svc: AcademicsService,
    private readonly logger: ActivityLoggerService,
  ) {}

  @Public() @Get()
  @ApiOperation({ summary: 'Get all active programs' })
  findAll() { return this.svc.findAllPrograms(); }

  @Public() @Get(':degree')
  @ApiOperation({ summary: 'Get program by degree (BSc | MSc | PhD)' })
  findByDegree(@Param('degree') degree: string) { return this.svc.findProgramByDegree(degree); }

  @Post() @UseGuards(RolesGuard) @Roles('admin') @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Create program' })
  async create(@Body() dto: CreateProgramDto, @CurrentUser() admin: Admin, @Req() req: Request) {
    const result = await this.svc.createProgram(dto);
    void this.logger.log(admin.id, 'CREATE_PROGRAM', ip(req));
    return result;
  }

  @Patch(':id') @UseGuards(RolesGuard) @Roles('admin') @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Update program' })
  async update(@Param('id') id: string, @Body() dto: UpdateProgramDto, @CurrentUser() admin: Admin, @Req() req: Request) {
    const result = await this.svc.updateProgram(id, dto);
    void this.logger.log(admin.id, 'UPDATE_PROGRAM', ip(req));
    return result;
  }

  @Delete(':id') @UseGuards(RolesGuard) @Roles('super_admin') @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: '[Super Admin] Delete program' })
  async remove(@Param('id') id: string, @CurrentUser() admin: Admin, @Req() req: Request) {
    const result = await this.svc.deleteProgram(id);
    void this.logger.log(admin.id, 'DELETE_PROGRAM', ip(req));
    return result;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
//  COURSES
// ─────────────────────────────────────────────────────────────────────────────
@ApiTags('Academics — Courses')
@Controller('academics/courses')
export class CoursesController {
  constructor(
    private readonly svc: AcademicsService,
    private readonly logger: ActivityLoggerService,
  ) {}

  @Public() @Get()
  @ApiOperation({ summary: 'Get courses (filter by degree & semester)' })
  @ApiQuery({ name: 'degree',   required: false, enum: ['BSc','MSc','PhD'] })
  @ApiQuery({ name: 'semester', required: false, type: Number })
  findAll(@Query('degree') degree?: string, @Query('semester') semester?: number) {
    return this.svc.findAllCourses(degree, semester ? +semester : undefined);
  }

  @Public() @Get('curriculum/:degree')
  @ApiOperation({ summary: 'Get full curriculum grouped by semester' })
  getCurriculum(@Param('degree') degree: string) { return this.svc.getCurriculum(degree); }

  @Public() @Get('code/:code')
  @ApiOperation({ summary: 'Get course by code (e.g. CSE-301)' })
  findByCode(@Param('code') code: string) { return this.svc.findCourseByCode(code); }

  @Public() @Get(':id')
  @ApiOperation({ summary: 'Get course by ID' })
  findOne(@Param('id') id: string) { return this.svc.findCourseById(id); }

  @Post() @UseGuards(RolesGuard) @Roles('admin') @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Create course' })
  async create(@Body() dto: CreateCourseDto, @CurrentUser() admin: Admin, @Req() req: Request) {
    const result = await this.svc.createCourse(dto);
    void this.logger.log(admin.id, 'CREATE_COURSE', ip(req));
    return result;
  }

  @Patch(':id') @UseGuards(RolesGuard) @Roles('admin') @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Update course' })
  async update(@Param('id') id: string, @Body() dto: UpdateCourseDto, @CurrentUser() admin: Admin, @Req() req: Request) {
    const result = await this.svc.updateCourse(id, dto);
    void this.logger.log(admin.id, 'UPDATE_COURSE', ip(req));
    return result;
  }

  @Delete(':id') @UseGuards(RolesGuard) @Roles('super_admin') @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: '[Super Admin] Delete course' })
  async remove(@Param('id') id: string, @CurrentUser() admin: Admin, @Req() req: Request) {
    const result = await this.svc.deleteCourse(id);
    void this.logger.log(admin.id, 'DELETE_COURSE', ip(req));
    return result;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
//  ACADEMIC RESOURCES
// ─────────────────────────────────────────────────────────────────────────────
@ApiTags('Academics — Resources')
@Controller('academics/resources')
export class ResourcesController {
  constructor(
    private readonly svc: AcademicsService,
    private readonly logger: ActivityLoggerService,
  ) {}

  @Public() @Get()
  @ApiOperation({ summary: 'Get published resources' })
  @ApiQuery({ name: 'type',   required: false })
  @ApiQuery({ name: 'degree', required: false })
  findAll(@Query('type') type?: string, @Query('degree') degree?: string) {
    return this.svc.findAllResources(type, degree);
  }

  @Public() @Get(':id')
  @ApiOperation({ summary: 'Get resource by ID' })
  findOne(@Param('id') id: string) { return this.svc.findResourceById(id); }

  @Post() @UseGuards(RolesGuard) @Roles('admin') @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Create resource' })
  async create(@Body() dto: CreateAcademicResourceDto, @CurrentUser() admin: Admin, @Req() req: Request) {
    const result = await this.svc.createResource(dto);
    void this.logger.log(admin.id, 'CREATE_RESOURCE', ip(req));
    return result;
  }

  @Patch(':id') @UseGuards(RolesGuard) @Roles('admin') @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Update resource' })
  async update(@Param('id') id: string, @Body() dto: UpdateAcademicResourceDto, @CurrentUser() admin: Admin, @Req() req: Request) {
    const result = await this.svc.updateResource(id, dto);
    void this.logger.log(admin.id, 'UPDATE_RESOURCE', ip(req));
    return result;
  }

  @Delete(':id') @UseGuards(RolesGuard) @Roles('super_admin') @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: '[Super Admin] Delete resource' })
  async remove(@Param('id') id: string, @CurrentUser() admin: Admin, @Req() req: Request) {
    const result = await this.svc.deleteResource(id);
    void this.logger.log(admin.id, 'DELETE_RESOURCE', ip(req));
    return result;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
//  LABORATORIES
// ─────────────────────────────────────────────────────────────────────────────
@ApiTags('Academics — Laboratories')
@Controller('academics/labs')
export class LaboratoriesController {
  constructor(
    private readonly svc: AcademicsService,
    private readonly logger: ActivityLoggerService,
  ) {}

  @Public() @Get()
  @ApiOperation({ summary: 'Get all active labs' })
  findAll() { return this.svc.findAllLabs(); }

  @Public() @Get(':slug')
  @ApiOperation({ summary: 'Get lab by slug' })
  findBySlug(@Param('slug') slug: string) { return this.svc.findLabBySlug(slug); }

  @Post() @UseGuards(RolesGuard) @Roles('admin') @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Create lab' })
  async create(@Body() dto: CreateLaboratoryDto, @CurrentUser() admin: Admin, @Req() req: Request) {
    const result = await this.svc.createLab(dto);
    void this.logger.log(admin.id, 'CREATE_LAB', ip(req));
    return result;
  }

  @Patch(':id') @UseGuards(RolesGuard) @Roles('admin') @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Update lab' })
  async update(@Param('id') id: string, @Body() dto: UpdateLaboratoryDto, @CurrentUser() admin: Admin, @Req() req: Request) {
    const result = await this.svc.updateLab(id, dto);
    void this.logger.log(admin.id, 'UPDATE_LAB', ip(req));
    return result;
  }

  @Delete(':id') @UseGuards(RolesGuard) @Roles('super_admin') @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: '[Super Admin] Delete lab' })
  async remove(@Param('id') id: string, @CurrentUser() admin: Admin, @Req() req: Request) {
    const result = await this.svc.deleteLab(id);
    void this.logger.log(admin.id, 'DELETE_LAB', ip(req));
    return result;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
//  STATS (admin dashboard widget)
// ─────────────────────────────────────────────────────────────────────────────
@ApiTags('Academics — Stats')
@Controller('academics/stats')
export class AcademicsStatsController {
  constructor(private readonly svc: AcademicsService) {}

  @Public() @Get()
  @ApiOperation({ summary: 'Get academics stats for homepage/dashboard' })
  getStats() { return this.svc.getStats(); }
}

// ─────────────────────────────────────────────────────────────────────────────
//  PROGRAM SECTIONS — 10-section content system
// ─────────────────────────────────────────────────────────────────────────────
@ApiTags('Academics — Sections')
@Controller('academics/programs/:programId/sections')
export class ProgramSectionsController {
  constructor(private readonly svc: AcademicsService, private readonly logger: ActivityLoggerService) {}

  @Public() @Get()
  @ApiOperation({ summary: 'Get published sections for a program' })
  getSections(@Param('programId') programId: string, @Query('admin') admin?: string) {
    return this.svc.getProgramSections(programId, admin === 'true');
  }

  @Post() @UseGuards(RolesGuard) @Roles('editor') @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Upsert a program section' })
  async upsertSection(
    @Param('programId') programId: string,
    @Body() dto: { sectionKey: string; title?: string; content?: string; sortOrder?: number; isPublished?: boolean },
    @CurrentUser() admin: Admin, @Req() req: Request,
  ) {
    const result = await this.svc.upsertProgramSection(programId, dto.sectionKey, dto);
    void this.logger.log(admin.id, 'UPSERT_PROGRAM_SECTION', ip(req));
    return result;
  }

  @Delete(':id') @UseGuards(RolesGuard) @Roles('editor') @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteSection(@Param('id') id: string, @CurrentUser() admin: Admin, @Req() req: Request) {
    const result = await this.svc.deleteProgramSection(id);
    void this.logger.log(admin.id, 'DELETE_PROGRAM_SECTION', ip(req));
    return result;
  }

  @Post(':sectionId/documents') @UseGuards(RolesGuard) @Roles('editor') @ApiBearerAuth()
  async addDocument(
    @Param('sectionId') sectionId: string,
    @Body() dto: { title: string; fileUrl: string; fileType?: string; fileSizeBytes?: number; sortOrder?: number },
  ) { return this.svc.addDocumentToSection(sectionId, dto); }

  @Delete(':sectionId/documents/:docId') @UseGuards(RolesGuard) @Roles('editor') @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteDocument(@Param('docId') docId: string) { return this.svc.deleteDocument(docId); }
}

// ─────────────────────────────────────────────────────────────────────────────
//  PROGRAM TERMS — curriculum structure
// ─────────────────────────────────────────────────────────────────────────────
@ApiTags('Academics — Terms')
@Controller('academics/programs/:programId/terms')
export class ProgramTermsController {
  constructor(private readonly svc: AcademicsService, private readonly logger: ActivityLoggerService) {}

  @Public() @Get()
  async getTerms(@Param('programId') programId: string, @Query('admin') admin?: string) {
    return this.svc.getProgramTerms(programId, admin === 'true');
  }

  @Post() @UseGuards(RolesGuard) @Roles('editor') @ApiBearerAuth()
  async upsertTerm(
    @Param('programId') programId: string,
    @Body() dto: { termKey: string; label: string; sortOrder?: number; isPublished?: boolean },
    @CurrentUser() admin: Admin, @Req() req: Request,
  ) {
    const result = await this.svc.upsertProgramTerm(programId, dto.termKey, dto);
    void this.logger.log(admin.id, 'UPSERT_PROGRAM_TERM', ip(req));
    return result;
  }

  @Delete(':id') @UseGuards(RolesGuard) @Roles('editor') @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteTerm(@Param('id') id: string, @CurrentUser() admin: Admin, @Req() req: Request) {
    const result = await this.svc.deleteProgramTerm(id);
    void this.logger.log(admin.id, 'DELETE_PROGRAM_TERM', ip(req));
    return result;
  }

  @Post(':termId/courses') @UseGuards(RolesGuard) @Roles('editor') @ApiBearerAuth()
  async addCourse(
    @Param('termId') termId: string,
    @Body() dto: { courseId: string; category?: string; sortOrder?: number },
  ) { return this.svc.addCourseToTerm(termId, dto.courseId, dto.category, dto.sortOrder); }

  @Delete(':termId/courses/:courseId') @UseGuards(RolesGuard) @Roles('editor') @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeCourse(@Param('termId') termId: string, @Param('courseId') courseId: string) {
    return this.svc.removeCourseFromTerm(termId, courseId);
  }
}
